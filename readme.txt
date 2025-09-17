1. prisma is an open source orm (orbject relational mapping) tool for type script that simplifies database interaction
2. it helps you interact with databases using a type safe query builder and eliminates the need to write raw sql queries 
3. prisma provides prisma cient , a powerful auto genrated query builder  , prisma migrate for db schema migration
4. migration is  a process of evolving nd managing changes to a db schema over time 



npm init -y
first install prisma (npm  i prisma --save -dev)
npx prisma init (it creates prisma.schema , .env  ,.gitignore files auto matically)
after writing all the schema , creating model 
run this command (npx prisma migrate dev --name init )
we can give any name to that --(name )