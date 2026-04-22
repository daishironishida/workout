import { NextResponse, type NextRequest } from "next/server"

// デモモード: 認証スキップ
export default async function proxy(request: NextRequest) {
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
