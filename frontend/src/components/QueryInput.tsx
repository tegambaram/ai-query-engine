import { useForm } from 'react-hook-form'
import { Sparkles, Loader2, ChevronRight } from 'lucide-react'
import clsx from 'clsx'

interface FormValues {
  question: string
}

interface QueryInputProps {
  onSubmit: (question: string) => void
  isLoading: boolean
}

const EXAMPLE_QUERIES = [
  'Show top 5 customers by total revenue',
  'Which city generated the highest sales?',
  'List customers who spent more than $1000',
  'What is the average order value by status?',
  'How many orders were placed each month?',
]

export default function QueryInput({ onSubmit, isLoading }: QueryInputProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormValues>()

  const onFormSubmit = (data: FormValues) => {
    if (!isLoading) onSubmit(data.question.trim())
  }

  return (
    <div className="card animate-fade-in">
      {/* Header */}
      <div className="card-header">
        <div className="p-1.5 bg-brand-500/20 rounded-lg">
          <Sparkles className="w-4 h-4 text-brand-400" />
        </div>
        <span className="card-title">Ask a Business Question</span>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div>
          <textarea
            {...register('question', {
              required: 'Please enter a question',
              minLength: { value: 3, message: 'Question is too short' },
              maxLength: { value: 500, message: 'Question is too long (max 500 chars)' },
            })}
            rows={3}
            placeholder="Ask a business question... e.g. 'Show top 5 customers by revenue'"
            disabled={isLoading}
            className={clsx(
              'w-full bg-gray-800/60 border rounded-xl px-4 py-3',
              'text-gray-100 placeholder-gray-500 text-sm',
              'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent',
              'transition-all resize-none',
              errors.question ? 'border-red-500' : 'border-gray-700',
              isLoading && 'opacity-50 cursor-not-allowed',
            )}
          />
          {errors.question && (
            <p className="mt-1 text-xs text-red-400">{errors.question.message}</p>
          )}
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            type="submit"
            disabled={isLoading}
            className={clsx(
              'flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm',
              'bg-brand-600 hover:bg-brand-500 text-white',
              'transition-all duration-200',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-gray-900',
            )}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Query
              </>
            )}
          </button>

          <span className="text-xs text-gray-600 hidden sm:block">
            Powered by Google Gemini 2.0
          </span>
        </div>
      </form>

      {/* Example queries */}
      <div className="mt-5 pt-5 border-t border-gray-800">
        <p className="text-xs text-gray-500 mb-3 font-medium">Try an example:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_QUERIES.map((q) => (
            <button
              key={q}
              type="button"
              disabled={isLoading}
              onClick={() => {
                setValue('question', q)
                if (!isLoading) onSubmit(q)
              }}
              className={clsx(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs',
                'bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white',
                'border border-gray-700 hover:border-gray-600',
                'transition-all duration-150',
                'disabled:opacity-40 disabled:cursor-not-allowed',
              )}
            >
              <ChevronRight className="w-3 h-3 text-brand-400" />
              {q}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
