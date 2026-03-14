import { ethers } from "ethers";

const abi = [
    "function decimals() public view returns (uint8)",
    "function symbol() public view returns (string)",
    "function balanceOf(address _owner) public view returns (uint256 balance)"
]

export async function getBalance(provider, userAddress, TOKEN_ADDRESS) {
    console.log(provider);
    try {
        if (userAddress === "") {
            throw new Error("Please Input the Address");
        }

        if (TOKEN_ADDRESS === "") {
            throw new Error("Please Input the Token");
        }

        if (TOKEN_ADDRESS === "native") {
            const balance = await provider.getBalance(userAddress);
            const formatBalance = ethers.formatEther(balance);
            return {
                balance: formatBalance,
                symbol: "ETH"
            };
        }
        else {
            const contract = new ethers.Contract(TOKEN_ADDRESS, abi, provider);
            console.log(contract);
            console.log(contract.symbol);
            const decimals = await contract.decimals();
            console.log("decimals: ", decimals);
            const symbol = await contract.symbol();
            console.log("symbol: ", symbol);

            const balances = await contract.balanceOf(userAddress);

            const balance = ethers.formatUnits(balances, decimals);

            console.log("balance: ", balance);
            return {
                balance: balance,
                symbol: symbol
            };
        }
    }
    catch (error) {
        console.log(error.message);
        return error.message;
    }

}

export function truncateDecimal(num, decimalPlaces) {
    const [intPart, decPart = ""] = num.split(".");
    return intPart + "." + decPart.slice(0, decimalPlaces);
}