<template>
  <div class="relative w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
    <!-- Заголовок -->
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-gray-800">Планировщик дня (задачи на 1 час)</h1>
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
            <label class="block text-sm font-medium text-gray-700 mb-1">
              Время начала
              <span class="text-xs text-gray-500">(длительность: 1 час)</span>
            </label>
            <select
              v-model="newTask.startTime"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              :class="
                isTimeSlotAvailable(newTask.startTime)
                  ? 'border-green-300 bg-green-50'
                  : 'border-red-300 bg-red-50'
              "
            >
              <option
                v-for="slot in store.availableTimeSlots"
                :key="slot"
                :value="slot"
                class="text-green-600"
              >
                {{ slot }} - {{ calculateEndTime(slot) }} (свободно)
              </option>
              <option
                v-for="slot in bookedTimeSlots"
                :key="slot"
                :value="slot"
                disabled
                class="text-red-600"
              >
                {{ slot }} - {{ calculateEndTime(slot) }} (занято)
              </option>
            </select>
          </div>
          <div class="flex items-end">
            <button
              type="submit"
              :disabled="!isTimeSlotAvailable(newTask.startTime)"
              :class="[
                'w-full py-2 px-4 rounded-md transition duration-200',
                isTimeSlotAvailable(newTask.startTime)
                  ? 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed',
              ]"
            >
              Добавить
            </button>
          </div>
        </div>

        <!-- Сообщение об ошибке -->
        <div
          v-if="errorMessage"
          class="p-3 bg-red-50 border border-red-200 rounded-md text-red-700 text-sm"
        >
          {{ errorMessage }}
        </div>

        <!-- Подсказка -->
        <div class="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">
          💡 Каждая задача занимает ровно 1 час. Выберите свободный временной интервал.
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
          class="w-24 py-4 flex-shrink-0 border-r border-gray-200 bg-gray-50 flex items-center justify-center"
        >
          <div class="text-sm font-medium text-gray-600 text-center">
            <div>{{ formatHour(hourData.hour) }}</div>
            <div class="text-xs text-gray-400">
              - {{ calculateEndTime(formatHour(hourData.hour)) }}
            </div>
          </div>
        </div>

        <!-- Задачи для этого часа -->
        <div class="flex-1 py-3 px-4">
          <div v-for="task in hourData.tasks" :key="task.id" class="mb-2 last:mb-0">
            <div
              :class="[
                'p-3 rounded-lg border-l-4 shadow-sm cursor-pointer transition-all duration-200 relative',
                task.completed
                  ? 'bg-green-50 border-green-400 text-green-800 hover:bg-green-100'
                  : 'bg-blue-50 border-blue-400 text-gray-800 hover:bg-blue-100',
              ]"
              @click="store.toggleTaskCompletion(task.id)"
            >
              <!-- Индикатор длительности -->
              <div
                class="absolute -top-2 -right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full"
              >
                1 час
              </div>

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
                  <div>
                    <span
                      :class="[
                        'font-medium block',
                        task.completed ? 'line-through text-green-600' : '',
                      ]"
                    >
                      {{ task.title }}
                    </span>
                    <span class="text-sm text-gray-500">
                      {{ task.startTime }} - {{ task.endTime }}
                    </span>
                  </div>
                </div>
                <div class="flex items-center space-x-2">
                  <button
                    @click.stop="store.deleteTask(task.id)"
                    class="text-red-500 hover:text-red-700 transition duration-200 p-1 rounded hover:bg-red-50"
                    title="Удалить задачу"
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
            Свободно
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

      <!-- Статистика по времени -->
      <div class="mt-4 pt-4 border-t border-gray-200">
        <div class="text-center">
          <div class="text-lg font-semibold text-gray-700">
            Занято времени: {{ store.tasks.length }}/24 часов
          </div>
          <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              class="bg-blue-500 h-2 rounded-full transition-all duration-500"
              :style="{ width: `${(store.tasks.length / 24) * 100}%` }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useScheduleStore } from '@/stores/schedule'

const store = useScheduleStore()
const errorMessage = ref('')

const newTask = ref({
  title: '',
  startTime: store.availableTimeSlots[0] || '09:00',
})

// Вычисляемые свойства для статистики
const completedTasks = computed(() => store.tasks.filter((task) => task.completed).length)

const pendingTasks = computed(() => store.tasks.filter((task) => !task.completed).length)

const completionRate = computed(() => {
  if (store.tasks.length === 0) return 0
  return Math.round((completedTasks.value / store.tasks.length) * 100)
})

// Занятые временные слоты
const bookedTimeSlots = computed(() => {
  const allSlots = Array.from({ length: 24 }, (_, i) => i.toString().padStart(2, '0') + ':00')
  return allSlots.filter((slot) => !store.availableTimeSlots.includes(slot))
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
const addNewTask = async () => {
  if (!newTask.value.title.trim() || !isTimeSlotAvailable(newTask.value.startTime)) {
    errorMessage.value = 'Заполните название задачи и выберите свободное время'
    return
  }

  try {
    await store.addTask({
      title: newTask.value.title.trim(),
      startTime: newTask.value.startTime,
    })
    newTask.value.title = ''
    newTask.value.startTime = store.availableTimeSlots[0] || '09:00'
    errorMessage.value = ''
  } catch (error) {
    errorMessage.value = error.message
  }
}

const isTimeSlotAvailable = (timeSlot) => {
  return store.availableTimeSlots.includes(timeSlot)
}

const calculateEndTime = (startTime) => {
  const [hours, minutes] = startTime.split(':').map(Number)
  let endHours = hours + 1
  if (endHours >= 24) {
    endHours = 0
  }
  return `${endHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`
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
  }, 60000)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>
