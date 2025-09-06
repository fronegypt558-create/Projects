import React from 'react'
import Styles from './NotFound.module.css'
import { Helmet } from 'react-helmet'

export default function NotFound() {
    return (
    <>
        <Helmet>
            <meta charSet="utf-8" />
            <title>Not Found</title>
        </Helmet>
        <h1>NotFound</h1>
    </>
    )
}
