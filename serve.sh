export EXPRESS_PORT=80
echo "building client"
cd client;
npm i;
npx vite build;
cp ./dist/* ../API/ui -r;
cd ../API;
npm i;
npx tsx ./src/index.ts