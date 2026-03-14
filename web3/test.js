import { ethers } from "ethers";
// import { web3 } from "../context/Web3Context.jsx";
import { connectWallet } from "./wallet.js";

const abi = [
    "function decimals() public view returns (uint8)",
    "function balanceOf(address _owner) public view returns (uint256 balance)",
    "function transfer(address _to, uint256 _value) public returns(bool success)"
]

const USDT_ADDRESS = "0xdAC17F958D2ee523a2206206994597C13D831ec7";


export async function getContract() {
    // const provider = web3 ? web3.provider : "Connect Wallet";
    const provider = new ethers.BrowserProvider(window.ethereum);

    const contract = new ethers.Contract(USDT_ADDRESS, abi, provider);

    console.log("decimals: ", await contract.decimals());

    return contract;
}