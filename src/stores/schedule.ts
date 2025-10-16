import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useScheduleStore = defineStore('schedule', () => {
  // State
  const tasks = ref([])
  const currentTime = ref(new Date())

  // Загружаем задачи из localStorage при инициализации
  const loadTasksFromStorage = () => {
    try {
      const savedTasks = localStorage.getItem('daily-scheduler-tasks')
      if (savedTasks) {
        const parsedTasks = JSON.parse(savedTasks)
        // Восстанавливаем даты
        tasks.value = parsedTasks.map((task) => ({
          ...task,
          // Убеждаемся, что endTime вычислен корректно
          endTime: task.endTime || calculateEndTime(task.startTime),
        }))
      }
    } catch (error) {
      console.error('Ошибка загрузки задач из localStorage:', error)
      tasks.value = []
    }
  }

  // Сохраняем задачи в localStorage
  const saveTasksToStorage = () => {
    try {
      localStorage.setItem('daily-scheduler-tasks', JSON.stringify(tasks.value))
    } catch (error) {
      console.error('Ошибка сохранения задач в localStorage:', error)
    }
  }

  // Инициализация
  loadTasksFromStorage()

  // Автоматически сохраняем задачи при изменении
  watch(
    tasks,
    (newTasks) => {
      saveTasksToStorage()
    },
    { deep: true },
  )

  // Actions
  const addTask = (task) => {
    const startTime = task.startTime
    const endTime = calculateEndTime(startTime)

    // Проверяем, нет ли уже задачи в этот временной интервал
    const hasConflict = tasks.value.some((existingTask) => {
      return isTimeOverlap(startTime, endTime, existingTask.startTime, existingTask.endTime)
    })

    if (hasConflict) {
      throw new Error('В этот временной интервал уже есть задача')
    }

    const newTask = {
      id: Date.now() + Math.random(), // Уникальный ID
      ...task,
      endTime: endTime,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    tasks.value.push(newTask)
    sortTasks()

    return newTask
  }

  const updateTask = (id, updates) => {
    const taskIndex = tasks.value.findIndex((task) => task.id === id)
    if (taskIndex !== -1) {
      // При обновлении времени также проверяем конфликты
      if (updates.startTime) {
        const startTime = updates.startTime
        const endTime = calculateEndTime(startTime)

        const hasConflict = tasks.value.some((existingTask, index) => {
          if (existingTask.id === id) return false // Пропускаем текущую задачу
          return isTimeOverlap(startTime, endTime, existingTask.startTime, existingTask.endTime)
        })

        if (hasConflict) {
          throw new Error('В этот временной интервал уже есть задача')
        }
        updates.endTime = endTime
      }

      tasks.value[taskIndex] = {
        ...tasks.value[taskIndex],
        ...updates,
        updatedAt: new Date().toISOString(),
      }
      sortTasks()
    }
  }

  const deleteTask = (id) => {
    tasks.value = tasks.value.filter((task) => task.id !== id)
  }

  const toggleTaskCompletion = (id) => {
    const task = tasks.value.find((task) => task.id === id)
    if (task) {
      task.completed = !task.completed
      task.updatedAt = new Date().toISOString()
    }
  }

  const clearAllTasks = () => {
    tasks.value = []
  }

  const exportTasks = () => {
    const dataStr = JSON.stringify(tasks.value, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    return URL.createObjectURL(dataBlob)
  }

  const importTasks = (importedTasks) => {
    // Проверяем корректность импортируемых данных
    if (!Array.isArray(importedTasks)) {
      throw new Error('Некорректный формат данных')
    }

    // Валидируем каждую задачу
    const validTasks = importedTasks.filter(
      (task) =>
        task &&
        typeof task === 'object' &&
        task.title &&
        task.startTime &&
        /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(task.startTime),
    )

    // Проверяем конфликты
    const conflicts = []
    validTasks.forEach((task) => {
      const endTime = calculateEndTime(task.startTime)
      const hasConflict = tasks.value.some((existingTask) =>
        isTimeOverlap(task.startTime, endTime, existingTask.startTime, existingTask.endTime),
      )
      if (hasConflict) {
        conflicts.push(task)
      }
    })

    if (conflicts.length > 0) {
      throw new Error(`Найдены конфликты для ${conflicts.length} задач`)
    }

    // Добавляем задачи
    validTasks.forEach((task) => {
      tasks.value.push({
        ...task,
        id: task.id || Date.now() + Math.random(),
        endTime: task.endTime || calculateEndTime(task.startTime),
        completed: task.completed || false,
        importedAt: new Date().toISOString(),
      })
    })

    sortTasks()
  }

  const sortTasks = () => {
    tasks.value.sort((a, b) => {
      const timeA = parseTime(a.startTime)
      const timeB = parseTime(b.startTime)
      return timeA - timeB
    })
  }

  const parseTime = (timeString) => {
    const [hours, minutes] = timeString.split(':').map(Number)
    return hours * 60 + minutes
  }

  const calculateEndTime = (startTime) => {
    const [hours, minutes] = startTime.split(':').map(Number)
    let endHours = hours + 1
    // Обрабатываем переход через полночь
    if (endHours >= 24) {
      endHours = 0
    }
    return `${endHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
  }

  const isTimeOverlap = (start1, end1, start2, end2) => {
    const start1Min = parseTime(start1)
    const end1Min = parseTime(end1)
    const start2Min = parseTime(start2)
    const end2Min = parseTime(end2)

    // Учитываем переход через полночь
    if (end1Min < start1Min) end1Min += 24 * 60
    if (end2Min < start2Min) end2Min += 24 * 60

    return start1Min < end2Min && end1Min > start2Min
  }

  const updateCurrentTime = () => {
    currentTime.value = new Date()
  }

  // Getters
  const sortedTasks = computed(() => {
    return [...tasks.value].sort((a, b) => {
      const timeA = parseTime(a.startTime)
      const timeB = parseTime(b.startTime)
      return timeA - timeB
    })
  })

  const currentTimeInMinutes = computed(() => {
    return currentTime.value.getHours() * 60 + currentTime.value.getMinutes()
  })

  const tasksByHour = computed(() => {
    const hours = Array.from({ length: 24 }, (_, i) => i)
    return hours.map((hour) => {
      const hourString = hour.toString().padStart(2, '0') + ':00'
      const tasksForHour = tasks.value.filter((task) => {
        const taskHour = parseInt(task.startTime.split(':')[0])
        return taskHour === hour
      })
      return {
        hour,
        time: hourString,
        tasks: tasksForHour,
      }
    })
  })

  const availableTimeSlots = computed(() => {
    const allSlots = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0') + ':00')

    const bookedSlots = tasks.value.map((task) => task.startTime)

    return allSlots.filter((slot) => !bookedSlots.includes(slot))
  })

  const storageInfo = computed(() => {
    const used = JSON.stringify(tasks.value).length
    const max = 5 * 1024 * 1024 // 5MB - примерный лимит localStorage
    return {
      used,
      max,
      percentage: Math.round((used / max) * 100),
    }
  })

  return {
    // State
    tasks,
    currentTime,

    // Actions
    addTask,
    updateTask,
    deleteTask,
    toggleTaskCompletion,
    updateCurrentTime,
    clearAllTasks,
    exportTasks,
    importTasks,
    loadTasksFromStorage,

    // Getters
    sortedTasks,
    currentTimeInMinutes,
    tasksByHour,
    availableTimeSlots,
    storageInfo,
  }
})
