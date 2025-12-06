"use strict";
//interfce => shapes for object
const user = { id: 111, name: "abiha", createdAt: new Date() };
const admin = { ...user, role: "admin" };
