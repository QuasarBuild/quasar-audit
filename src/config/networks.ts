export const NETWORKS = {
  PUBLIC: 'Public Global Stellar Network ; September 2015',
  TESTNET: 'Test SDF Network ; September 2015'
};

export const HORIZON_URLS = {
  PUBLIC: 'https://horizon.stellar.org',
  TESTNET: 'https://horizon-testnet.stellar.org'
};

export function getActiveNetwork() {
  return process.env['STELLAR_NETWORK'] === 'TESTNET' ? NETWORKS.TESTNET : NETWORKS.PUBLIC;
}
