import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";

export default function LayOut() {
    return <div
        style={{
            width: "100vw",
            height: "100vh",
            display: "flex"
        }}
    >
        <div style={{
            width: "30vw",
            backgroundColor: "lightblue",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            padding: "20px 10px 0 10px"
        }}>
            <Link to={"/admin/home"}>首页</Link>
            <Link to={"/admin/about"}>关于</Link>
            <Link to={"/admin/my"}>我的</Link>
            <Link to={"/admin/productlist"}>商品列表</Link>
        </div>
        <div style={{
            flex: 1,
            backgroundColor: "#fff"
        }}>

            {/* 子路由占位组件 */}
            <Outlet />
        </div>
    </div>
}