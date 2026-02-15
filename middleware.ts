import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
const isPublicRoute = createRouteMatcher([
    "/signup",
    "/sign-in",
    "/forgot-password", 
    "/home",
    "/",
])
const isPublicApiRoute = createRouteMatcher([
    "/api/videos",
    "/api/user",
    ])
export default clerkMiddleware(async (auth,req)=>{
    const{userId} = await auth();
    const currentUrl = new URL(req.url)
    const isAccessingDashboard = currentUrl.pathname === "/home"
    const isApiRequest = currentUrl.pathname.startsWith("/api")

    if(userId&& isPublicRoute(req)&& !isAccessingDashboard){
        return NextResponse.redirect(new URL("/home",req.url))
}
// Note logged in
if(!userId){
    if(!isPublicApiRoute(req)&& !isPublicRoute(req)){
        return NextResponse.redirect(new URL("/sign-in",req.url))
    }
    if(isApiRequest && !isPublicApiRoute(req)){
        return NextResponse.redirect(new URL("/signin",req.url))
    }
}
return NextResponse.next()
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};