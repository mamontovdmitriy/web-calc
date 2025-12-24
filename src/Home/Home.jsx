import { Button, ButtonGroup } from 'react-bootstrap'
import System from '../Layout/System'

export default function Home() {
  return (
    <System>
      <h1>Welcome!</h1>

      <p>Click "Get started" button to run the price calculator. Enter your server configuration and get average prices for basic solutions.</p>

      <div className='d-grid gap-2 my-2'>
        <Button variant="primary" href='/calc/'>Get started</Button>

        <Button variant="secondary" href='/info/'>Get more info</Button>
      </div>
    </System>
  )
}
