# vat calculator backend
this is a small but powerful backend for a vat calculator. i built this to make it easy for people to calculate tax on items and save them as transactions without too much stress. 

## what this project actually does
the main thing this does is let you send a list of items with their prices and vat rates and it calculates the totals for you. you can also save these as transactions in a database. 


here is the breakdown of the features:
- calculating vat: anyone can do this. you dont need to be logged in.
- creating transactions: also public. anybody can generate a transaction.
- viewing transactions: this is private. you need to be logged in to see the history.
- finalizing transactions: only admins can mark a transaction as finalised.
- reports and export: only admins can see the money summaries or export everything to a csv file.

## how to set it up
first you need to make sure you have node and npm installed. then you follow these steps:

1. install the dependencies:
run "npm install" in your terminal. 

2. setup your database:
you need a .env file. i cant show you mine because of security but it needs a DATABASE_URL. 
once you have that run:
"npx prisma db push" to sync the data base
"npx prisma generate" to make the prisma client work

3. setup jwt secrets:
in that same .env file you should add JWT_ACCESS_SECRET and JWT_REFRESH_SECRET so the login works properly.

## how to run it
to start the app for testing or development just run:
"npm run start:dev"
this will watch your files and restart if you change anything.

## admin and accounts
the system uses roles. there are ADMIN, ACCOUNTANT and VIEWER. 
to create your first admin account you can use the register endpoint. its at /auth/register. 
once you have an account you use /auth/login to get a token. put that token in your request headers as a bearer token to access some parts of the api.

## api docs
if you want to see exactly what to send to each endpoint check out this link:
https://documenter.getpostman.com/view/26145396/2sBXVfks5r

## technical stuff i fixed
i had to resolve some issues with esm modules because of the uuid package so i switched to the native node crypto way of making random ids. also i made sure the auth system doesnt crash when you try to use it on public pages.

everything should be working fine now. if there are any bugs just let me know.
