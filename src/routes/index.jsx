import { createBrowserRouter, Navigate } from "react-router-dom";
import LayOut from "../pages/LayOut";
import Login from "../pages/Login";
import Home from "../pages/Home";
import About from "../pages/About";
// import My from "../pages/My";
import ProductList from "../pages/ProductList";
import { lazy } from "react";
import { Suspense } from "react";
/* 
当前代码组织形式的问题：
1. 所有的页面都打包到同一个js中，即便有些页面不访问，也加载了
2. 当资源量大的时候，首次加载需要下载的资源比较多，会导致首次加载白屏
3. 具体到某一个路由，该页面也可能加载数据，当前页面需要有加载状态，不能白屏。

解决方案：
1.分包 使用 import 函数进行vite打包分包，显式的告诉 vite 打包工具，为该页面进行单独打包，访问时才进行加载

*/

// ()=>import 是 vite 提供的动态异步导入
console.log(import("../pages/Login"))
const LazyMy = lazy(() => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(import("../pages/My"))
        }, 2000)
    })
})

export const router = createBrowserRouter([
    // 根路径重定向到 /admin/home
    {
        path: "/",
        element: <Navigate to={"/admin/home"} replace={true}></Navigate>
    },
    {
        path: "/admin",
        element: <LayOut />,
        children: [
            {
                index: true,
                element: <Navigate to={"/admin/home"} replace={true}></Navigate>
            },
            {
                path: "home",
                element: <Home />,
            },
            // /admin/prodcutlist
            {
                path: "productlist",
                element: <ProductList />,
            },
            // /admin/my
            {
                path: "my",
                element: <Suspense fallback={<div>loading</div>}>
                    <LazyMy />
                </Suspense>,
            },
            // /admin/about
            {
                path: "about",
                element: <About />,
            },
        ]
    },
    {
        path: "/login",
        element: <Login />
    }
])