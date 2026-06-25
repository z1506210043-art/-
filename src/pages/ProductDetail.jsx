import { useSearchParams } from "react-router-dom"
import { useParams } from "react-router-dom"

export default function ProductDetail() {
    // 动态路由传参
    const params = useParams()
    const [searchParams] = useSearchParams()
    console.log(searchParams.get('name'))
    console.log(params)
    return <>
        商品详情
    </>
}