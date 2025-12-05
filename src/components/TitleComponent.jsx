import React, { memo } from 'react'
import { Helmet } from 'react-helmet-async';

const TitleComponent = ({title}) => {
  return (
    <>
        {console.log('Title Component rendering')}
        {title && (
          <Helmet>
              <title>{title}</title>
          </Helmet>
        )}
    </>
  )
}

export default memo(TitleComponent);