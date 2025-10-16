import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useScheduleStore = defineStore('schedule', () => {
  // State
  const tasks = ref([])
  const currentTime = ref(new Date())

  // Actions
  const addTask = (task) => {
    tasks.value.push({
      id: Date.now(),
      ...task,
      completed: false,
    })
    sortTasks()
  }

  const updateTask = (id, updates) => {
    const taskIndex = tasks.value.findIndex((task) => task.id === id)
    if (taskIndex !== -1) {
      tasks.value[taskIndex] = { ...tasks.value[taskIndex], ...updates }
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
    }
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

    // Getters
    sortedTasks,
    currentTimeInMinutes,
    tasksByHour,
  }
})
