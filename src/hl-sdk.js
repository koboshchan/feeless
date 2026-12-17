import {
  HttpTransport,
  WebSocketTransport,
  InfoClient,
  ExchangeClient,
  SubscriptionClient,
  ApiRequestError,
} from '@nktkas/hyperliquid';
import {
  formatPrice,
  formatSize,
  SymbolConverter,
} from '@nktkas/hyperliquid/utils';
import {
  createWalletClient,
  createPublicClient,
  custom,
  http,
  parseUnits,
  formatUnits,
  erc20Abi,
  isAddress,
  getAddress,
} from 'viem';
import {
  generatePrivateKey,
  privateKeyToAccount,
} from 'viem/accounts';
import { arbitrum } from 'viem/chains';

window.HL = {
  HttpTransport,
  WebSocketTransport,
  InfoClient,
  ExchangeClient,
  SubscriptionClient,
  ApiRequestError,
  formatPrice,
  formatSize,
  SymbolConverter,
  createWalletClient,
  createPublicClient,
  custom,
  http,
  parseUnits,
  formatUnits,
  erc20Abi,
  isAddress,
  getAddress,
  generatePrivateKey,
  privateKeyToAccount,
  arbitrum,
};
