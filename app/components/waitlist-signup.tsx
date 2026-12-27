"use client"

import { useState, useEffect } from "react"
import { getWaitlistCount } from "../actions/waitlist"
import { XIcon } from "./icons/x-icon"
import { InstagramIcon } from "./icons/instagram-icon"
import { DiscordIcon } from "./icons/discord-icon"
import { FacebookIcon } from "./icons/facebook-icon"
import { LinkedInIcon } from "./icons/linkedin-icon"
import { SocialIcon } from "./social-icon"
import { WaitlistForm } from "./waitlist-form"
import Image from "next/image"

export function WaitlistSignup() {
  const [waitlistCount, setWaitlistCount] = useState(0)

  useEffect(() => {
    getWaitlistCount().then((count) => setWaitlistCount(count))
  }, [])

  const handleSuccess = (count: number) => {
    setWaitlistCount(count)
  }

  const avatars = [
    { src: "/vagner.jpeg", alt: "Vagner" },
    { src: "/bruno.jpeg", alt: "Bruno" },
    { src: "/estevam.jpeg", alt: "Estevam" },
  ]

  return (
    <div className="w-full max-w-xl mx-auto p-6 sm:p-8 flex flex-col justify-between min-h-screen">
      <div className="flex-1 flex flex-col justify-center items-center text-center">
        <div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-br from-gray-200 to-gray-600 leading-tight">
            Faça Parte do Laboratório de Transformação Digital
          </h2>
        </div>
        <div>
          <p className="text-base sm:text-lg md:text-xl mb-8 text-gray-300 leading-relaxed">
            O Laboratório de Transformação Digital (LTD) da Estácio une academia e serviço público para desenvolver soluções tecnológicas inovadoras em parceria com as Prefeituras de São José e Florianópolis.
          </p>
        </div>
        <div className="w-full">
          <WaitlistForm onSuccess={handleSuccess} />
        </div>
        <div>
          <div className="flex items-center justify-center mt-8">
            <div className="flex -space-x-2 mr-4">
              {avatars.map((avatar, index) => (
                <div
                  key={index}
                  className="w-10 h-10 rounded-full border-2 border-white/20 overflow-hidden relative"
                >
                  <Image
                    src={avatar.src}
                    alt={avatar.alt}
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
              ))}
            </div>
            <p className="text-white font-semibold text-sm sm:text-base">
              {waitlistCount > 0 ? `${waitlistCount} pessoas já se inscreveram` : 'Seja o primeiro a se inscrever!'}
            </p>
          </div>
        </div>
      </div>
      <div className="pt-8 flex justify-center space-x-6 flex-wrap gap-y-3">
        <SocialIcon
          href="https://www.linkedin.com/school/estacio/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          icon={<LinkedInIcon className="w-6 h-6" />}
        />
        <SocialIcon
          href="https://www.instagram.com/estacio_brasil/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          icon={<InstagramIcon className="w-6 h-6" />}
        />
        <SocialIcon
          href="https://www.facebook.com/br.estacio/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          icon={<FacebookIcon className="w-6 h-6" />}
        />
        <SocialIcon
          href="https://discord.gg/E4HpscGT"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Discord"
          icon={<DiscordIcon className="w-6 h-6" />}
        />
        <SocialIcon
          href="https://x.com/estacio_br"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X (antigo Twitter)"
          icon={<XIcon className="w-6 h-6" />}
        />
      </div>
    </div>
  )
}
