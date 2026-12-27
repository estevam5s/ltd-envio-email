'use client'

import { useState, useEffect, useTransition } from 'react'
import { joinWaitlist } from '../actions/waitlist'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Loader2, Check, Send, AlertCircle } from 'lucide-react'
import { useToast } from "@/components/ui/use-toast"

interface WaitlistFormProps {
  onSuccess: (count: number) => void;
}

interface FormState {
  success?: boolean
  message?: string
  count?: number
  error?: string
}

export function WaitlistForm({ onSuccess }: WaitlistFormProps) {
  const [email, setEmail] = useState('')
  const [isPending, startTransition] = useTransition()
  const [formState, setFormState] = useState<FormState | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const [hasError, setHasError] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    if (formState?.success) {
      setShowSuccess(true)
      setHasError(false)
      toast({
        title: "Sucesso! 🎉",
        description: formState.message,
        duration: 5000,
      })
      if (formState.count) {
        onSuccess(formState.count)
      }
      setEmail('')
      setTimeout(() => setShowSuccess(false), 3000)
    } else if (formState?.success === false) {
      setShowSuccess(false)
      setHasError(true)
      toast({
        title: "Erro",
        description: formState.message || formState.error,
        variant: "destructive",
        duration: 5000,
      })
      setTimeout(() => setHasError(false), 2000)
    }
  }, [formState, toast, onSuccess])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      setHasError(true)
      toast({
        title: "Email obrigatório",
        description: "Por favor, digite um endereço de email válido.",
        variant: "destructive",
      })
      return
    }
    
    const formData = new FormData()
    formData.append('email', email)

    startTransition(async () => {
      try {
        const result = await joinWaitlist(null, formData)
        setFormState(result)
      } catch (error) {
        console.error('Erro ao enviar:', error)
        setFormState({
          success: false,
          message: 'Ocorreu um erro ao enviar. Tente novamente.',
          error: 'Erro de rede'
        })
      }
    })
  }

  const isLoading = isPending
  const isDone = showSuccess

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4 mb-8">
      <div className={`
        flex flex-col sm:flex-row overflow-hidden rounded-xl p-1 gap-2 sm:gap-0 transition-all duration-300
        ${hasError 
          ? 'bg-red-500/10 ring-2 ring-red-500/50' 
          : isDone 
          ? 'bg-green-500/10 ring-2 ring-green-500/50'
          : 'bg-white/5 ring-1 ring-white/20 focus-within:ring-2 focus-within:ring-blue-500'
        }
      `}>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="Digite seu email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setHasError(false)
          }}
          disabled={isLoading}
          aria-describedby="email-error"
          className="w-full border-0 bg-transparent text-white placeholder:text-gray-400 focus:ring-0 focus:border-transparent focus-visible:border-transparent focus:outline-none active:ring-0 active:outline-none focus-visible:ring-0 focus-visible:outline-none active:border-transparent focus-visible:ring-offset-0"
        />
        <Button 
          type="submit" 
          disabled={isLoading || isDone || !email} 
          className={`
            relative overflow-hidden font-semibold px-4 rounded-lg transition-all duration-300 ease-out focus:outline-none w-full sm:w-[160px]
            shadow-lg hover:shadow-xl
            ${isDone 
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white' 
              : hasError
              ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white'
              : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white'
            }
            ${isLoading ? 'cursor-not-allowed' : 'hover:scale-105'}
            ${isLoading ? 'animate-pulse' : ''}
          `}
        >
          {/* Estado padrão */}
          <span className={`
            flex items-center justify-center gap-2 transition-all duration-300 ease-out
            ${isLoading ? 'opacity-0 scale-95 -translate-y-2' : 'opacity-100 scale-100 translate-y-0'}
            ${isDone || hasError ? 'opacity-0 scale-95' : ''}
          `}>
            <Send className="h-4 w-4" />
            Participar
          </span>
          
          {/* Estado de carregamento */}
          <span className={`
            absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out
            ${isLoading ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
          `}>
            <div className="flex items-center gap-2">
              <Loader2 className="h-5 w-5 animate-spin" />
              <span className="text-sm font-medium">Enviando...</span>
            </div>
          </span>

          {/* Estado de sucesso */}
          <span className={`
            absolute inset-0 flex items-center justify-center gap-2 transition-all duration-300 ease-out
            ${isDone ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2'}
          `}>
            <Check className="h-5 w-5 animate-bounce" />
            <span className="text-sm font-medium">Inscrito!</span>
          </span>

          {/* Estado de erro */}
          <span className={`
            absolute inset-0 flex items-center justify-center gap-2 transition-all duration-300 ease-out
            ${hasError ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
          `}>
            <AlertCircle className="h-5 w-5" />
          </span>
        </Button>
      </div>
      
      {/* Mensagem de sucesso com animação */}
      <div className={`
        transition-all duration-500 ease-out overflow-hidden
        ${isDone ? 'opacity-100 max-h-32 translate-y-0' : 'opacity-0 max-h-0 -translate-y-2'}
      `}>
        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-lg p-3 text-center">
          <p className="text-green-300 text-sm font-medium animate-pulse">
            ✨ Você foi adicionado à lista de espera com sucesso!
          </p>
          <p className="text-green-300/70 text-xs mt-1">
            Verifique seu email para confirmação
          </p>
        </div>
      </div>

      {/* Mensagem de erro */}
      <div className={`
        transition-all duration-300 ease-out overflow-hidden
        ${hasError ? 'opacity-100 max-h-32 translate-y-0' : 'opacity-0 max-h-0 -translate-y-2'}
      `}>
        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
          <p className="text-red-300 text-sm font-medium mb-2">
            ⚠️ Erro ao processar sua inscrição. Tente novamente.
          </p>
          <a
            href="/debug"
            className="text-red-400 hover:text-red-300 underline text-xs"
            target="_blank"
            rel="noopener noreferrer"
          >
            💡 Página de diagnóstico
          </a>
        </div>
      </div>
    </form>
  )
}
