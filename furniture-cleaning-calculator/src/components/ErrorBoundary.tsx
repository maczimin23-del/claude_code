import { Component, type ErrorInfo, type ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  error: Error | null
}

/**
 * Последний рубеж защиты: если где-то в дереве компонентов вылетит
 * необработанное исключение (например, из-за битого конфига при адаптации
 * под нового клиента), пользователь увидит понятное сообщение с кнопкой
 * "Обновить страницу" вместо пустого белого экрана.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Калькулятор упал с ошибкой:', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-6 text-center">
          <p className="text-lg font-semibold text-slate-900">Что-то пошло не так</p>
          <p className="text-sm text-slate-500">
            Попробуйте обновить страницу. Если ошибка повторится — сообщите владельцу сайта.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Обновить страницу
          </button>
        </div>
      )
    }

    return this.props.children
  }
}
