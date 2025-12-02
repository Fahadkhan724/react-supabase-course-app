export const isTokenExpire = (tokenTimestamp) => {
  const currentTimestamp = Math.floor(Date.now() / 1000); // seconds
  return currentTimestamp > tokenTimestamp;
};
