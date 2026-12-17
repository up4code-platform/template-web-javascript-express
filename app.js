import express from "express"

const app = express()

app.get("/", (req, res) => {
	const clicks = Number(req.query.clicks ?? 0)
	res.send(`<!doctype html>
		<body style="margin: 0; height: 100vh; display: grid; place-items: center">
		<a href="?clicks=${clicks + 1}" style="font-size: 32px; color: inherit; text-decoration: none">You clicked ${clicks} times</a>`)
})

app.listen(process.env.PORT ?? 3000)
