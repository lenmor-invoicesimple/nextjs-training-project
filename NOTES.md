### Layout vs template

layout is completely static

template - a bit dynamic, can change based on client-side state


### use client

this is just regular React
but now have to specify this 'directive'
(to diff. with server-side)

e.g. copyright year with a timestamp

Static pages getes cached, but if 
you need a dynamic value, 
you need it to be on client side


### Static params

generateStaticParams

e.g. fetch blog posts from a CMS/DB, then
pre-render static page for each

/app/blog/[slug]/page.tsx


### Server actions

async functions that gets called on server
but usually initiated from some interaction 

like an API route, but cleaner, more streamlined

still "cross the network boundary"
client to server, post data, update something, etc

access to headers, cookies, redirection, etc

Security
- you can't easily call this in curl/Postman
because you won't know which route to call
- it just works in a form because you can import it from the client
(next js magic)

### Expo router, for mobile


### `use server`

every function exported is a route
Then the route is obfuscated (you don't see the code)

just no need to setup routes, just export a function


### 2 separate bundles: server and client modules

server can't use window/DOM stuff

client can't use server stuff like FS

You can import function to client
e.g. call POST function on creating a post
but that code won't show up in client


### react query
if you use it, don't make a client fetcher
just pass it the server function

## Client Form action

 <Form action={formAction} 

 this is the reference to the server function

 no need for "controlled inputs" for submitting forms
unidirectional data flow

```js
  const [state, formAction, isPending] = useActionState<
    ActionResponse,
    FormData
  >() => {
    try {
        // like a fetch
      const result = await signUp(formData)
```

## lib/ functions on the server

"util" / DAL "data access layers"
functions that are used by server actions, usually for getting data from DB, etc
but they are NOT server actions
just regular functions
(that's why we separate server actions with a `use server`)

can only import these functions in components 
that don't have `use client`


### async components

block rendering it until request is done

```js
export default async function DashboardPage() {
  const issues = await getIssues()
```

remember that Server Components are just
regular functions that returns jsx
You can make regular functions async