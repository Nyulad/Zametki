// ЭТОТ ФАЙЛ ОТВЕЧАЕТ ЗА СОХРАНЕНИЕ ДАННЫХ В БРАУЗЕРЕ

// Имя ключа в localStorage (как ящик с надписью "Мои заметки")
const STORAGE_KEY = 'NOTES_APP_STATE'

// Это начальные данные при первом запуске
const getInitialState = () => ({
  // Папки: пока только корневая папка "root"
  folders: {
    'root': {
      id: 'root',
      name: 'Мои заметки',
      parentId: null   // у корня нет родителя
    }
  },
  // Заметки: пока пустой объект (нет заметок)
  notes: {},
  // ID корневой папки
  rootFolderId: 'root'
})

// Загрузка данных из localStorage
export const loadState = () => {
  try {
    // Пытаемся достать сохранённые данные
    const savedState = localStorage.getItem(STORAGE_KEY)
    
    // Если ничего нет - возвращаем начальное состояние
    if (savedState === null) {
      return getInitialState()
    }
    
    // Превращаем текст обратно в объект
    return JSON.parse(savedState)
  } catch (error) {
    // Если ошибка - просто создаём начальное состояние
    console.error('Ошибка загрузки:', error)
    return getInitialState()
  }
}

// Сохранение данных в localStorage
export const saveState = (state) => {
  try {
    // Превращаем объект в текст
    const serializedState = JSON.stringify(state)
    // Сохраняем в localStorage
    localStorage.setItem(STORAGE_KEY, serializedState)
  } catch (error) {
    // Если ошибка (например, закончилось место) - показываем сообщение
    console.error('Ошибка сохранения:', error)
    alert('Ошибка сохранения данных!')
  }
}

// Генерация уникального ID
import { v4 as uuidv4 } from 'uuid'
export const generateId = () => uuidv4()