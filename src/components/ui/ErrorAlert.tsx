"use client";
import { AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "./Button";

interface ErrorAlertProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorAlert({ message, onRetry }: ErrorAlertProps) {
  return (
    <div className="flex gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4" role="alert">
      <AlertCircle className="h-5 w-5 shrink-0 text-red-400" />
      <div className="flex-1">
        <p className="text-sm text-red-300">{message}</p>
        {onRetry && (
          <Button variant="ghost" className="mt-2 !w-auto px-0 text-red-400 hover:text-red-300" onClick={onRetry}>
            <RotateCcw className="mr-1 inline h-3.5 w-3.5" />
            Reintentar
          </Button>
        )}
      </div>
    </div>
  );
}
