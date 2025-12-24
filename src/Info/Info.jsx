import { useLaunchParams } from '@tma.js/sdk-react'
import System from '../Layout/System'

export default function Info() {
  const p = useLaunchParams(true)
  const s = JSON.stringify(p)

  return (
    <System>
      <textarea className='w-100'>
        {s}
      </textarea>
    </System>
  )
}