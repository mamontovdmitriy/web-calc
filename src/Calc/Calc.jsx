import { Form, Table } from 'react-bootstrap'
import System from '../Layout/System'
import { useState } from 'react'

export default function Calc() {
  const [cpu, setCpu] = useState(1)
  const [mem, setMem] = useState(2)
  const [count, setCount] = useState(1)

  return (
    <System>
      <h1>Online calculator</h1>

      <Table bordered className='w-100'>
        <thead className='border'>
          <tr>
            <th>CPU: {cpu}</th>
            <th>Memory: {mem}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className='w-50'>
              {[1,2,4,8,16,32,64,128,256,512,].map((core) => (
                <Form.Check
                  key={`cpu-${core}`}
                  type='radio'
                  label={core}
                  name='cpu'
                  value={core}
                  onChange={(event) => setCpu(event.target.value)}
                  checked={core == cpu}
                />
              ))}
            </td>
            <td>
              {[1,2,4,8,16,32,64,128,256,512,].map((gb) => (
                <Form.Check
                  key={`mem-${gb}`}
                  type='radio'
                  label={`${gb} Gb`}
                  name='mem'
                  value={gb}
                  onChange={(event) => setMem(event.target.value)}
                  checked={gb == mem}
                />
              ))}
            </td>
          </tr>
          
          <tr>
            <th colSpan={2}>
              Count: {count}
              <Form.Range
                min={1} 
                max={10}
                value={count}
                onChange={(event) => setCount(event.target.value)}
              />
            </th>
          </tr>
        </tbody>
        <tfoot className='border'>
          <tr><th colSpan={2}>Performance: {cpu} x {mem} x {count} = {cpu * mem * count}</th></tr>
        </tfoot>
      </Table>
    </System>
  )
}