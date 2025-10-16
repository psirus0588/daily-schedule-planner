<template>
  <div class="relative w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
    <!-- Заголовок -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Планировщик дня</h1>
      <div class="text-sm text-gray-600">
        {{ formatTime(store.currentTime) }}
      </div>
    </div>

    <!-- Форма добавления задачи -->
    <div class="mb-6 p-4 bg-gray-50 rounded-lg">
      <form @submit.prevent="addNewTask" class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Задача</label>
            <input
              v-model="newTask.title"
              type="text"
              placeholder="Что нужно сделать?"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Время начала</label>
            <input
              v-model="newTask.startTime"
              type="time"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div class="flex items-end">
            <button
              type="submit"
              class="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md transition duration-200"
            >
              Добавить
            </button>
          </div>
        </div>
      </form>
    </div>

    <!-- Временная линия -->
    <div class="relative border border-gray-200 rounded-lg">
      <!-- Текущее время линия -->
      <div
        v-if="showCurrentTimeLine"
        :style="{ top: currentTimePosition + 'px' }"
        class="absolute left-0 right-0 z-10 flex items-center px-4"
      >
        <div class="w-3 h-3 bg-red-500 rounded-full"></div>
        <div class="flex-1 h-0.5 bg-red-500"></div>
        <span class="ml-2 text-sm text-red-500 font-medium bg-white px-2 py-1 rounded">
          Сейчас: {{ formatTime(store.currentTime) }}
        </span>
      </div>

      <!-- Часы и задачи -->
      <div
        v-for="hourData in store.tasksByHour"
        :key="hourData.hour"
        class="flex border-b border-gray-200 last:border-b-0 hover:bg-gray-50 transition-colors duration-200"
        :style="{ height: '80px' }"
      >
        <!-- Время -->
        <div
          class="w-20 py-4 flex-shrink-0 border-r border-gray-200 bg-gray-50 flex items-center justify-center"
        >
          <div class="text-sm font-medium text-gray-600 text-center">
            {{ formatHour(hourData.hour) }}
          </div>
        </div>

        <!-- Задачи для этого часа -->
        <div class="flex-1 py-3 px-4">
          <div v-for="task in hourData.tasks" :key="task.id" class="mb-2 last:mb-0">
            <div
              :class="[
                'p-3 rounded-lg border-l-4 shadow-sm cursor-pointer transition-all duration-200',
                task.completed
                  ? 'bg-green-50 border-green-400 text-green-800 hover:bg-green-100'
                  : 'bg-blue-50 border-blue-400 text-gray-800 hover:bg-blue-100',
              ]"
              @click="store.toggleTaskCompletion(task.id)"
            >
              <div class="flex justify-between items-start">
                <div class="flex items-center space-x-3">
                  <div
                    :class="[
                      'w-4 h-4 rounded border-2 flex items-center justify-center',
                      task.completed
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-gray-400',
                    ]"
                  >
                    <svg
                      v-if="task.completed"
                      class="w-3 h-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="3"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span
                    :class="['font-medium', task.completed ? 'line-through text-green-600' : '']"
                  >
                    {{ task.title }}
                  </span>
                </div>
                <div class="flex items-center space-x-2">
                  <span class="text-sm text-gray-500 bg-white px-2 py-1 rounded border">
                    {{ task.startTime }}
                  </span>
                  <button
                    @click.stop="store.deleteTask(task.id)"
                    class="text-red-500 hover:text-red-700 transition duration-200 p-1 rounded hover:bg-red-50"
                  >
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Пустое состояние -->
          <div
            v-if="hourData.tasks.length === 0"
            class="text-gray-400 text-sm italic h-full flex items-center justify-center"
          >
            Нет задач
          </div>
        </div>
      </div>
    </div>

    <!-- Статистика -->
    <div class="mt-6 p-4 bg-gray-50 rounded-lg">
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div>
          <div class="text-2xl font-bold text-blue-600">{{ store.tasks.length }}</div>
          <div class="text-sm text-gray-600">Всего задач</div>
        </div>
        <div>
          <div class="text-2xl font-bold text-green-600">{{ completedTasks }}</div>
          <div class="text-sm text-gray-600">Выполнено</div>
        </div>
        <div>
          <div class="text-2xl font-bold text-orange-600">{{ pendingTasks }}</div>
          <div class="text-sm text-gray-600">Осталось</div>
        </div>
        <div>
          <div class="text-2xl font-bold text-purple-600">{{ completionRate }}%</div>
          <div class="text-sm text-gray-600">Прогресс</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useScheduleStore } from '@/stores/schedule'

const store = useScheduleStore()

const newTask = ref({
  title: '',
  startTime: '09:00',
})

// Вычисляемые свойства для статистики
const completedTasks = computed(() => store.tasks.filter((task) => task.completed).length)

const pendingTasks = computed(() => store.tasks.filter((task) => !task.completed).length)

const completionRate = computed(() => {
  if (store.tasks.length === 0) return 0
  return Math.round((completedTasks.value / store.tasks.length) * 100)
})

// Позиция текущего времени на временной линии
const currentTimePosition = computed(() => {
  const minutesInDay = 24 * 60
  const currentMinutes = store.currentTimeInMinutes
  const totalHeight = store.tasksByHour.length * 80 // 80px на каждый час
  return (currentMinutes / minutesInDay) * totalHeight
})

const showCurrentTimeLine = computed(() => {
  const totalHeight = store.tasksByHour.length * 80
  return currentTimePosition.value >= 0 && currentTimePosition.value <= totalHeight
})

// Методы
const addNewTask = () => {
  if (newTask.value.title.trim()) {
    store.addTask({
      title: newTask.value.title.trim(),
      startTime: newTask.value.startTime,
    })
    newTask.value.title = ''
    newTask.value.startTime = '09:00'
  }
}

const formatTime = (date) => {
  if (!date || !(date instanceof Date)) {
    return '--:--'
  }
  return date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

const formatHour = (hour) => {
  return hour.toString().padStart(2, '0') + ':00'
}

// Обновление времени каждую минуту
let timer = null

onMounted(() => {
  store.updateCurrentTime()
  timer = setInterval(() => {
    store.updateCurrentTime()
  }, 60000) // Обновлять каждую минуту
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>
