# README.md (English)

# Daily Schedule Planner

A modern, responsive daily schedule planning application built with Vue 3, Tailwind CSS, and Pinia.

## 🚀 Features

- **Visual Timeline**: Interactive timeline showing your daily schedule
- **Real-time Current Time Indicator**: Live indicator showing current time on the timeline
- **Task Management**: Add, edit, complete, and delete tasks
- **Hour-based Scheduling**: Plan your day in hourly intervals
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Modern UI**: Clean, intuitive interface built with Tailwind CSS
- **State Management**: Efficient state management with Pinia

## 🛠️ Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **Tailwind CSS** - Utility-first CSS framework
- **Pinia** - Vue state management library
- **Vite** - Fast build tool and development server

## 📦 Installation

1. Clone the repository:

```bash
git clone https://github.com/psirus0588/daily-schedule-planner.git
```

2. Navigate to the project directory:

```bash
cd daily-schedule-planner
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and visit `http://localhost:3000`

## 🏗️ Build

To build the project for production:

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   └── Timeline.vue          # Main timeline component
├── stores/
│   └── schedule.js           # Pinia store for schedule management
├── App.vue                   # Root component
├── main.js                   # Application entry point
└── index.css                 # Global styles with Tailwind
```

## 🎯 Usage

1. **Adding Tasks**: Use the form at the top to add new tasks with specific start times
2. **Managing Tasks**: Click on tasks to mark them as completed/uncompleted
3. **Deleting Tasks**: Use the delete button to remove tasks
4. **Timeline View**: View your entire day schedule with visual timeline
5. **Current Time**: See the real-time indicator showing current position on timeline

## 📊 Features in Detail

### Timeline Component

- Displays 24-hour schedule
- Real-time current time indicator
- Visual task blocks with completion status
- Responsive grid layout

### Task Management

- Add tasks with specific start times
- Toggle completion status
- Delete tasks
- Automatic sorting by time

### Statistics

- Total tasks count
- Completed tasks
- Pending tasks
- Completion percentage

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Vue.js team for the amazing framework
- Tailwind CSS for the utility-first CSS approach
- Pinia for simple yet powerful state management

---

# README.md (Russian)

# Планировщик ежедневного расписания

Современное адаптивное приложение для планирования ежедневного расписания, построенное на Vue 3, Tailwind CSS и Pinia.

## 🚀 Возможности

- **Визуальная временная шкала**: Интерактивная шкала с отображением вашего расписания
- **Индикатор текущего времени**: Живой индикатор, показывающий текущее время на шкале
- **Управление задачами**: Добавление, редактирование, завершение и удаление задач
- **Планирование по часам**: Планируйте свой день с почасовыми интервалами
- **Адаптивный дизайн**: Идеально работает на компьютерах и мобильных устройствах
- **Современный интерфейс**: Чистый, интуитивно понятный интерфейс на Tailwind CSS
- **Управление состоянием**: Эффективное управление состоянием с помощью Pinia

## 🛠️ Технологии

- **Vue 3** - Прогрессивный JavaScript фреймворк
- **Tailwind CSS** - Утилитарный CSS фреймворк
- **Pinia** - Библиотека управления состоянием для Vue
- **Vite** - Быстрый инструмент сборки и сервер разработки

## 📦 Установка

1. Клонируйте репозиторий:

```bash
git clone https://github.com/psirus0588/daily-schedule-planner.git
```

2. Перейдите в директорию проекта:

```bash
cd daily-schedule-planner
```

3. Установите зависимости:

```bash
npm install
```

4. Запустите сервер разработки:

```bash
npm run dev
```

5. Откройте браузер и перейдите по адресу `http://localhost:3000`

## 🏗️ Сборка

Для сборки проекта для продакшена:

```bash
npm run build
```

## 📁 Структура проекта

```
src/
├── components/
│   └── Timeline.vue          # Главный компонент временной шкалы
├── stores/
│   └── schedule.js           # Pinia хранилище для управления расписанием
├── App.vue                   # Корневой компонент
├── main.js                   # Точка входа приложения
└── index.css                 # Глобальные стили с Tailwind
```

## 🎯 Использование

1. **Добавление задач**: Используйте форму вверху для добавления новых задач с указанием времени начала
2. **Управление задачами**: Нажимайте на задачи для отметки выполнения/невыполнения
3. **Удаление задач**: Используйте кнопку удаления для удаления задач
4. **Просмотр расписания**: Просматривайте всё расписание дня с визуальной шкалой
5. **Текущее время**: Смотрите индикатор текущего времени в реальном времени

## 📊 Подробности возможностей

### Компонент временной шкалы

- Отображает 24-часовое расписание
- Индикатор текущего времени в реальном времени
- Визуальные блоки задач со статусом выполнения
- Адаптивная сетка

### Управление задачами

- Добавление задач с указанием времени начала
- Переключение статуса выполнения
- Удаление задач
- Автоматическая сортировка по времени

### Статистика

- Общее количество задач
- Выполненные задачи
- Оставшиеся задачи
- Процент выполнения

## 🤝 Участие в разработке

1. Сделайте форк проекта
2. Создайте ветку для функции (`git checkout -b feature/AmazingFeature`)
3. Зафиксируйте изменения (`git commit -m 'Add some AmazingFeature'`)
4. Запушьте ветку (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

## 📄 Лицензия

Этот проект лицензирован под MIT License - подробности см. в файле [LICENSE](LICENSE).

## 🙏 Благодарности

- Команде Vue.js за отличный фреймворк
- Tailwind CSS за утилитарный подход к CSS
- Pinia за простое и мощное управление состоянием
