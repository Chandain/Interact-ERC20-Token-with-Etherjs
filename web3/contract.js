import { ethers } from "ethers";
import { useWeb3 } from "../context/Web3Context.jsx";

const abi = [
    "function decimals() public view returns (uint8)",
    "function symbol() public view returns (string)",
    "function balanceOf(address _owner) public view returns (uint256 balance)",
    "function transfer(address _to, uint256 _value) public returns(bool success)"
]

//besok masukin fungsi contract ke file balance sam transfer
//juga abinya terus buat signer sama provider jadi parameter dari setiap fungsi tersebut

export async function getContract(TOKEN_ADDRESS) {
    const web3 = useWeb3();
    const provider = web3 ? web3.provider : "Connect Wallet";

    const contract = new ethers.Contract(TOKEN_ADDRESS, abi, provider);

    return contract;
}






