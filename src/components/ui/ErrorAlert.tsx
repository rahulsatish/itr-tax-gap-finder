interface ErrorAlertProps {
  message: string;
  onDismiss?: () => void;
}

export function ErrorAlert({ message, onDismiss }: ErrorAlertProps) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
      <div className="text-red-600 text-lg flex-shrink-0">⚠️</div>
      <div className="flex-1">
        <h3 className="font-semibold text-red-900 mb-1">Error</h3>
        <p className="text-red-800 text-sm">{message}</p>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-red-400 hover:text-red-600 flex-shrink-0"
        >
          ✕
        </button>
      )}
    </div>
  );
}
