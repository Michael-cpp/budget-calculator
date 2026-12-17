# budget-calculator

## Project Setup

Set the names of the two people shown in the app:

```sh
cp .env.example .env
```

Edit `PERSON_1_NAME` and `PERSON_2_NAME` in `.env`. The file is not committed. Without it, the app shows "Person 1" and "Person 2".

Then start the containers:

```sh
docker compose up -d
```

The interface will be accessible at the address
http://172.84.24.12:5173/

After changing `.env`, recreate the Vue container so it picks up the new names:

```sh
docker compose up -d --force-recreate vue
```
