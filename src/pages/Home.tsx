import { Input, BrowserCard, Button, Loading } from "@/components"
import { WorldIcon, TabsIcon, RayIcon, ControlsIcon } from '@/components/icons';
import LogoChrome from '@/assets/logo-chrome.png'
import LogoFirefox from '@/assets/logo-firefox.png'
import LogoEdge from '@/assets/logo-edge.png'

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from 'react-router-dom'

export default function Home() {
  
  const [browser, setBrowser] = useState('chrome');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();

  
  const schema = z.object({
  url: z.string().url("URL inválida"),
  tabs: z
    .number({
      error: "Digite um número válido",
    })
    .min(1, "Mínimo 1 aba")
    .max(50, "Máximo 50 abas"),
});
  
  type FormData = z.infer<typeof schema>;

  const { register, handleSubmit, formState: { errors }, reset} = useForm<FormData>({
    resolver: zodResolver(schema)
  });

 async function handleOpenBrowser(data: FormData) {
  try {
    setIsLoading(true)

    reset()

    const { tabs, url } = data

    const dataFormated = {
      browser,
      urls: Array(tabs).fill(url)
    }

    const response =
      await window.ipcRenderer.invoke(
        'open-browser',
        dataFormated
      )

      console.log(response)


    if (!response.success) {
      navigate('/browser-not-detected')
      return
    }

  } catch(error) {
    console.error(error)
  } finally {
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
}

  return (

    <>
      {isLoading && <Loading></Loading>}

      <main className="bg-[#0B0E11] h-screen flex flex-col items-center justify-center">
        <div className="w-155 flex flex-col p-10 bg-[#14181F] border border-[#2A2F38] rounded-lg">
          <div className="flex gap-2 items-center pb-10">
            <ControlsIcon />
            <h1 className="text-2xl font-semibold text-[#E1E2E7] leading-8">Parâmetros de sessão</h1>
          </div>

          <form onSubmit={handleSubmit(handleOpenBrowser)} className="flex flex-col gap-10">
            
            <div className="flex flex-col gap-5">
              <Input label="URL de destino" placeholder="https://example.com" icon={<WorldIcon />} {...register('url')} errors={errors?.url?.message} />
              <Input label="Abas" placeholder="20" icon={<TabsIcon />} type="number" {...register("tabs", {setValueAs: (v) => v === "" ? undefined : Number(v)})} errors={errors?.tabs?.message} />
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-[14px] font-medium text-[#BBCCB0]">Escolha o navegador</h3>
              <div className="flex items-center w-full gap-5">
                <BrowserCard text="Chrome" img={LogoChrome} onClick={() => setBrowser('chrome')} selected={browser === 'chrome'} />
                <BrowserCard text="Firefox" img={LogoFirefox} onClick={() => setBrowser('firefox')} selected={browser === 'firefox'} />
                <BrowserCard text="Edge" img={LogoEdge} onClick={() => setBrowser('edge')} selected={browser === 'edge'} />
              </div>
            </div>

            <Button text="Iniciar Sessão Anônima" type="submit" iconLeft={<RayIcon />} />
          </form>

        </div>
      </main>

      {/* Decorative */}

      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full bg-linear-to-t from-lime-500/5 to-transparent" />
    </>
  )
}
