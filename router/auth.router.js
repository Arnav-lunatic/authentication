import { Router } from "express";
import db from "../db/index.js";
import { userSessions, usersTable } from "../db/schema.js";
import { eq } from "drizzle-orm";
import { createHmac, randomBytes } from "crypto";

const router = Router();

router.get("/", async (req, res) => {
    const sessionID = req.headers['session-id'];
    
	if (!sessionID) {
		return res.status(401).json({ error: "You are not Logged in 1" });
	}

	const [userData] = await db
		.select({
            id: userSessions.id,
            userId: userSessions.userId,
            name: usersTable.name,
            email: usersTable.email,
		})
        .from(userSessions)
        .rightJoin(usersTable, eq(usersTable.id, userSessions.userId))
		.where((table) => eq(table.id, sessionID));

    if (!userData) return res.status(401).json({ error: "You are not Logged in" });
    
    return res.status(200).json({status: "success", userData})
});

router.post("/signup", async (req, res) => {
	const { name, email, password } = req.body;

	const [existingUser] = await db
		.select({
			email: usersTable.email,
		})
		.from(usersTable)
		.where((table) => eq(table.email, email));

	if (existingUser)
		return res
			.status(400)
			.json({ error: `user with email ${email} already exist` });

	const salt = randomBytes(256).toString("hex");
	const hashPassword = createHmac("sha256", salt)
		.update(password)
		.digest("hex");

	const [user] = await db
		.insert(usersTable)
		.values({
			name,
			email,
			password: hashPassword,
			salt,
		})
		.returning({ id: usersTable.id });

	return res
		.status(200)
		.json({ status: "success", data: { userId: user.id } });
});

router.post("/login", async (req, res) => {
	const { email, password } = req.body;

	const [existingUser] = await db
		.select({
			id: usersTable.id,
			email: usersTable.email,
			password: usersTable.password,
			salt: usersTable.salt,
		})
		.from(usersTable)
		.where((table) => eq(table.email, email));

	if (!existingUser) {
		return res.status(400).json({ error: `User not exists` });
	}

	const salt = existingUser.salt;
	const hashPassword = existingUser.password;

	const newHash = createHmac("sha256", salt).update(password).digest("hex");

	if (hashPassword != newHash) {
		return res.status(400).json({ error: "Incorrect Password" });
	}

	const [session] = await db
		.insert(userSessions)
		.values({
			userId: existingUser.id,
		})
		.returning({ id: userSessions.id });

	return res.json({ status: "success", session: session.id });
});

export default router;
