import { ethers } from "ethers";
import { ErrorDecoder } from 'ethers-decode-error';

const errorDecoder = ErrorDecoder.create();

const abi = [
    "function decimals() public view returns (uint8)",
    "function symbol() public view returns (string)",
    "function transfer(address _to, uint256 _value) public returns(bool success)"
]

export async function transferToken(provider, signer, toAddress, amount, TOKEN_ADDRESS) {
    try {

        if (toAddress === "") {
            throw new Error("Please Input the Address");
        }

        if (amount === "0") {
            throw new Error("amount must be more 0");
        }

        if (TOKEN_ADDRESS === "") {
            throw new Error("Please Input the Token");
        }

        if (TOKEN_ADDRESS === "native") {
            const transaction = await signer.sendTransaction({
                to: toAddress,
                value: ethers.parseEther(amount)
            })

            const receipts = transaction.wait();

            return {
                status: true,
                tx: transaction,
                receipt: receipts
            };
        }


        const contract = new ethers.Contract(TOKEN_ADDRESS, abi, provider);

        const decimals = await contract.decimals();
        const value = ethers.parseUnits(amount, decimals);

        const transaction = await contract.connect(signer).transfer(toAddress, value);
        const receipts = await transaction.wait();


        return {
            status: true,
            tx: tx,
            receipt: receipts
        };
    }
    catch (error) {
        const errorDecode = await errorDecoder.decode(error);

        console.log("Transaction Failed", `with reason: ${errorDecode.reason}`);

        return {
            status: false,
            error: errorDecode.reason
        };
    }

}