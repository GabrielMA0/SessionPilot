import { app, BrowserWindow } from 'electron'
import { ChildProcess, spawn } from 'child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { ipcMain } from 'electron'
import { execSync } from 'child_process'
import fs from 'fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// The built directory structure
//
// ├─┬─┬ dist
// │ │ └── index.html
// │ │
// │ ├─┬ dist-electron
// │ │ ├── main.js
// │ │ └── preload.mjs
// │
process.env.APP_ROOT = path.join(__dirname, '..')

// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = path.join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = path.join(process.env.APP_ROOT, 'dist')

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? path.join(process.env.APP_ROOT, 'public') : RENDERER_DIST

let win: BrowserWindow | null

function createWindow() {
  win = new BrowserWindow({
    icon: path.join(
      process.env.APP_ROOT!,
      'public',
      'logo.png'
    ),
    webPreferences: {
      preload: path.join(__dirname, 'preload.mjs'),
    },
  })

  win.maximize()

  if (VITE_DEV_SERVER_URL) {

    win.loadURL(VITE_DEV_SERVER_URL)

  } else {

    win.loadFile(
      path.join(
        __dirname,
        '../dist/index.html'
      )
    )

  }
}
// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
    win = null
  }
})

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})

app.whenReady().then(createWindow)

type Browser = 'chrome' | 'edge' | 'firefox'

function getBrowserPath(browser: Browser) {
  const paths = {
    chrome: [
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
    ],
    edge: [
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
    ],
    firefox: [
      'C:\\Program Files\\Mozilla Firefox\\firefox.exe',
      'C:\\Program Files (x86)\\Mozilla Firefox\\firefox.exe'
    ]
  }

  return paths[browser].find(path => fs.existsSync(path))
}


function openMac(
  browser: Browser,
  urls: string[]
) {

  const apps = {
    chrome: 'Google Chrome',
    edge: 'Microsoft Edge',
    firefox: 'Firefox'
  }

  const flags = {
    chrome: '--incognito',
    edge: '--inprivate',
    firefox: '--private-window'
  }

  const appName = apps[browser]

  const installedApps = execSync(
    'ls /Applications'
  ).toString()

  if (!installedApps.includes(`${appName}.app`)) {

    throw new Error(
      `${appName} não está instalado`
    )

  }

  return spawn('open', [
    '-a',
    appName,
    '--args',
    flags[browser],
    ...urls
  ])

}

function openWindows(browser: Browser, urls: string[]) {

  const flags = {
    chrome: '--incognito',
    edge: '--inprivate',
    firefox: '--private-window'
  }

  const browserPath = getBrowserPath(browser)

  if (!browserPath) {
    throw new Error(`${browser} não encontrado`)
  }

  return spawn(
    browserPath,
    [flags[browser], ...urls],
    {
      detached: true
    }
  )

  
}

function openLinux(browser: Browser, urls: string[]) {
  const executables = {
    chrome: 'google-chrome',
    edge: 'microsoft-edge',
    firefox: 'firefox'
  }

  const flags = {
    chrome: '--incognito',
    edge: '--inprivate',
    firefox: '--private-window'
  }

  return spawn(
    executables[browser],
    [flags[browser], ...urls],
    {
      detached: true
    }
  )
}

export function openBrowser(
  browser: Browser,
  urls: string[]
): Promise<{
  success: boolean
  message: string
}> {
  return new Promise((resolve) => {
    let child: ChildProcess

    try {
      switch (process.platform) {
        case 'darwin':
          child = openMac(browser, urls)
          break

        case 'win32':
          child = openWindows(browser, urls)
          break

        case 'linux':
          child = openLinux(browser, urls)
          break

        default:
          resolve({
            success: false,
            message: `Sistema operacional não suportado: ${process.platform}`
          })
          return
      }

      child.once('spawn', () => {
        resolve({
          success: true,
          message: 'Navegador aberto com sucesso'
        })
      })

      child.once('error', (error) => {
        resolve({
          success: false,
          message: error.message
        })
      })
    } catch (error) {
      resolve({
        success: false,
        message:
          error instanceof Error
            ? error.message
            : 'Erro desconhecido'
      })
      
    }
  })
}

ipcMain.handle(
  'open-browser',
  async (_, data)=>{

    return await openBrowser(
      data.browser,
      data.urls
    )

  }
)
