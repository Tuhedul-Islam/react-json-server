import React, { memo } from 'react'
import TitleComponent from './TitleComponent'

const Message = ({count, handleCount}) => {

  return (
    <>
        {console.log('Message Component rendering')}
        {count} Message Send<br />
        <button onClick={() => handleCount(count+1)}>Increment Count</button>
    </>
  )
}

export default memo(Message)