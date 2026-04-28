function LoadingState() {
  return (
    <div className="flex h-4 items-center gap-2" role="status" aria-live="polite">
      <span className="h-2 w-2 animate-bounce rounded-full bg-blue-300 [animation-delay:-0.2s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-blue-300 [animation-delay:-0.1s]" />
      <span className="h-2 w-2 animate-bounce rounded-full bg-blue-300" />
    </div>
  );
}

export default LoadingState;
