import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
export { seo, routes, productSchema } from './data/seo'
export { business } from './data/business'
export const render = (url: string) => renderToString(<StaticRouter location={url}><App /></StaticRouter>)
