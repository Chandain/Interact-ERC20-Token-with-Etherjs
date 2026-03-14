import { useState } from 'react'
import { getBalance, truncateDecimal } from '../web3/balance.js';
import { transferToken } from '../web3/transfer.js';
import { useWallet } from './element/connect-wallet.jsx'
import { useWeb3 } from "../context/Web3Context.jsx";
import './App.css'



function App() {

  const { web3, connectWallet } = useWallet();


  const [userAddress, setUserAddress] = useState("");
  const [receiver, setReceiver] = useState("");
  const [symbol, setSymbol] = useState("");
  const [amount, setAmount] = useState("0");


  const [balances, setBalances] = useState("");
  const [result, setResult] = useState(null);
  const [txs, setTxs] = useState("");
  const [error, setError] = useState("");

  function handleUserAddress(e) {
    setUserAddress(e.target.value);
  }

  function handleReceiver(e) {
    setReceiver(e.target.value);
  }

  function handleAmount(e) {
    setAmount(e.target.value);
  }


  const handleBalance = async () => {
    const TOKEN_ADDRESS = document.getElementById("TokenBalance").value;
    console.log(userAddress, TOKEN_ADDRESS);
    const { balance, symbol } = await getBalance(web3.provider, userAddress, TOKEN_ADDRESS);
    setBalances(truncateDecimal(balance, 2));
    setSymbol(symbol);
  }

  const handleTransfer = async () => {
    const TOKEN_ADDRESS = document.getElementById("TransferToken").value;


    console.log("Address value:", receiver);
    console.log("Address type:", typeof receiver);
    console.log("Address length:", receiver.length);

    try {
      const num = Number(amount);

      if (isNaN(num)) {
        throw new Error("Enter the Correct Amount");
      }
    }
    catch (error) {
      console.log(error);
    }

    const tx = await transferToken(web3.provider, web3.signer, receiver, amount, TOKEN_ADDRESS);

    if (tx.status === true) {
      setResult(true);
      setTxs(tx.tx);
    }
    else {
      setResult(false);
      setError(tx.error);
    }
  }

  return (
    <>
      <button onClick={connectWallet}>{web3 ? "Connected" : "Connect Wallet"}</button>
      <div>
        <p>Balance</p>
        <input value={userAddress} onChange={handleUserAddress} placeholder={"Input the Amount"} />
        <label>Token</label>
        <select id="TokenBalance" name="TokenBalance">
          <option value="">Select Token</option>
          <option value="native">ETH</option>
          <option value="0xdAC17F958D2ee523a2206206994597C13D831ec7">USDT</option>
          <option value="0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48">USDC</option>
        </select>

        <button onClick={handleBalance}>See Balance</button>
        <div>{balances} {symbol}</div>
      </div>
      <div>
        <p>Transfer</p>
        <select id="TransferToken" name="TransferToken">
          <option value="">Select Token</option>
          <option value="native">ETH</option>
          <option value="0xdAC17F958D2ee523a2206206994597C13D831ec7">USDT</option>
          <option value="0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48">USDC</option>
        </select>
        <p>Receiver:  </p>
        <input value={receiver} onChange={handleReceiver} placeholder="Input the Receiver" />
        <p>Amount: </p>
        <input value={amount} onChange={handleAmount} placeholder="Input the Amount" />
        <button onClick={handleTransfer} >Transfer</button>
      </div>
    </>
  )
}

export default App
