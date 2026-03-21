'use client'

import React, { useRef } from 'react'
import { makeStore, RootState } from '@/redux/store'
import { Provider } from 'react-redux'

const ReduxProvider = ({
    children,
    preloadState,
}: {
    children: React.ReactNode
    preloadState: Partial<RootState>
}) => {
    const storeRef = useRef(makeStore(preloadState))
    // eslint-disable-next-line react-hooks/refs
    return <Provider store={storeRef.current}>{children}</Provider>
}

export default ReduxProvider
