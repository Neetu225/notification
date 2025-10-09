import React from 'react'
import { FlashContext } from "../context/flash";

import { CheckCircleIcon } from '@heroicons/react/20/solid'
import { XCircleIcon } from '@heroicons/react/20/solid'

const Flash = () => {
  const { message, setFlash } = React.useContext(FlashContext);
  React.useEffect(
    () => {
      const timer1 = setTimeout(() => setFlash(null), 4000);
      return () => {
        clearTimeout( timer1 );
      }
    },
    [setFlash, message]
  )

  if( !message || !message?.message )    {
    return null;
  }

  if( !message?.type ) {
    message.type = "success"
  }


  const Success = () => {
    return (
      <div className="rounded-md bg-green-50 p-2">
      <div className="flex max-w-lg mx-auto items-center">
        <div className="shrink-0">
          <CheckCircleIcon aria-hidden="true" className="size-5 text-green-400" />
        </div>
        <div className="text-left align-middle pl-1">
          <h3 className="text-sm font-medium text-green-800">{message.message}</h3>
        </div>
        <div className="shrink-0 ml-auto">
          <button
            type="button"
            className="ml-3 rounded-md px-2 py-0 text-xs font-normal text-green-800 bg-green-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
            onClick={()=>setFlash(null)}
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
    )
  }

  const Error = () => {
    let errors: string[] = [];
    // console.log("message.message typeof", typeof message.message)
    if(typeof message.message === 'object' && message.message.length > 0 )  {
      errors = message.message;
    } else if(typeof message.message === 'string') errors.push(message.message)
    return (
      <div className="rounded-md bg-red-50 p-2">
      <div className="flex items-start max-w-lg mx-auto">
        <div className="shrink-0 items-start">
          <XCircleIcon aria-hidden="true" className="size-5 text-red-400" />
        </div>
        <div className="text-left align-middle pl-1">
          <h3 className="text-sm font-medium text-red-800">There were {errors.length} errors with your submission</h3>
          <div className="mt-2 text-sm text-red-700">
            <ul role="list" className="list-disc space-y-1 pl-5">
            {errors.map((value, index) => <li key={`err-${index}`}>{value}</li>)}
            </ul>
          </div>
        </div>
        <div className="shrink-0 ml-auto">
          <button
            type="button"
            className="ml-3 rounded-md px-2 py-0 text-xs font-normal text-red-800 bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
            onClick={()=>setFlash(null)}
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
    )
  }

  return (
    <div className="fixed top-0 right-0 left-0 text-center z-100">
      {message.type === 'success' && <Success />}
      {message.type === 'error' && <Error />}
    </div>
  )
}

export default Flash