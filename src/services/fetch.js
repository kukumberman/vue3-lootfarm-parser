
export default function(desiredUrl) {
  const url = `https://node-deploy-alex.herokuapp.com/cors?url=${desiredUrl}`;
  return fetch(url);
}