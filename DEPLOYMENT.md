# 📦 Deployment Guide

Complete guide for deploying DegreeProof contracts and frontend.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Contract Deployment](#contract-deployment)
- [Frontend Deployment](#frontend-deployment)
- [Post-Deployment](#post-deployment)
- [Troubleshooting](#troubleshooting)

## Prerequisites

### Required Tools
1. **Stellar CLI**
   ```bash
   cargo install --locked stellar-cli --features opt
   ```
   Verify installation:
   ```bash
   stellar --version
   ```

2. **Node.js & npm**
   - Node.js 18+ required
   - npm or yarn

3. **Rust & Cargo** (for contract building)
   - Install from: https://rustup.rs/

### Stellar Account Setup

1. **Generate Deployer Identity:**
   ```bash
   stellar keys generate deployer --network testnet
   ```

2. **Get Your Address:**
   ```bash
   stellar keys address deployer
   ```

3. **Fund Your Account:**
   Visit Friendbot:
   ```
   https://friendbot.stellar.org?addr=<YOUR_DEPLOYER_ADDRESS>
   ```
   Or use curl:
   ```bash
   curl "https://friendbot.stellar.org?addr=<YOUR_DEPLOYER_ADDRESS>"
   ```

## Contract Deployment

### Option 1: Automated Deployment (Recommended)

#### Windows (PowerShell)
```powershell
# Set deployer identity (if not using default 'deployer')
$env:DEPLOYER_IDENTITY="deployer"

# Run deployment script
.\scripts\deploy-contracts.ps1
```

#### Linux/Mac
```bash
# Make script executable
chmod +x scripts/deploy-contracts.sh

# Set deployer identity (optional)
export DEPLOYER_IDENTITY="deployer"

# Run deployment
./scripts/deploy-contracts.sh
```

The script will:
1. ✅ Build both contracts (Credential & Registry)
2. ✅ Optimize WASM files
3. ✅ Deploy to Stellar Testnet
4. ✅ Generate `.env` file with contract IDs

### Option 2: Manual Deployment

#### Step 1: Build Contracts
```bash
cd contracts
cargo build --target wasm32-unknown-unknown --release
```

#### Step 2: Optimize WASM (Optional but Recommended)
```bash
stellar contract optimize \
  --wasm target/wasm32-unknown-unknown/release/credential.wasm

stellar contract optimize \
  --wasm target/wasm32-unknown-unknown/release/registry.wasm
```

#### Step 3: Deploy Credential Contract
```bash
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/credential.wasm \
  --source deployer \
  --network testnet
```
Save the returned Contract ID.

#### Step 4: Deploy Registry Contract
```bash
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/registry.wasm \
  --source deployer \
  --network testnet
```
Save the returned Contract ID.

#### Step 5: Update Environment Variables
Create/update `.env`:
```env
VITE_CREDENTIAL_CONTRACT_ID=<YOUR_CREDENTIAL_CONTRACT_ID>
VITE_REGISTRY_CONTRACT_ID=<YOUR_REGISTRY_CONTRACT_ID>
VITE_HORIZON_URL=https://horizon-testnet.stellar.org
VITE_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org
VITE_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
VITE_NETWORK=TESTNET
```

## Frontend Deployment

### Build for Production
```bash
npm run build
```

This generates optimized files in the `dist/` directory.

### Deploy to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel --prod
   ```

3. **Set Environment Variables in Vercel Dashboard:**
   - `VITE_CREDENTIAL_CONTRACT_ID`
   - `VITE_REGISTRY_CONTRACT_ID`
   - `VITE_HORIZON_URL`
   - `VITE_SOROBAN_RPC_URL`
   - `VITE_NETWORK_PASSPHRASE`
   - `VITE_NETWORK`

### Deploy to Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

3. **Set Environment Variables:**
   ```bash
   netlify env:set VITE_CREDENTIAL_CONTRACT_ID <value>
   netlify env:set VITE_REGISTRY_CONTRACT_ID <value>
   # ... repeat for all variables
   ```

### Deploy to GitHub Pages

1. **Update `vite.config.ts`:**
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... other config
   })
   ```

2. **Build and Deploy:**
   ```bash
   npm run build
   git add dist -f
   git commit -m "Deploy to GitHub Pages"
   git subtree push --prefix dist origin gh-pages
   ```

## Post-Deployment

### Verify Contract Deployment

1. **Check Contract on Stellar Expert:**
   - Credential: `https://stellar.expert/explorer/testnet/contract/<CONTRACT_ID>`
   - Registry: `https://stellar.expert/explorer/testnet/contract/<REGISTRY_ID>`

2. **Test Contract Calls:**
   ```bash
   # Issue a test credential
   stellar contract invoke \
     --id <CREDENTIAL_CONTRACT_ID> \
     --source deployer \
     --network testnet \
     -- issue \
     --institution <YOUR_ADDRESS> \
     --credential_id "TEST-001" \
     --student_name "Test Student" \
     --degree_title "BS Test" \
     --graduation_year 2024

   # Verify it was issued
   stellar contract invoke \
     --id <CREDENTIAL_CONTRACT_ID> \
     --source deployer \
     --network testnet \
     -- get_credential \
     --credential_id "TEST-001"
   ```

### Test Frontend

1. Visit your deployed URL
2. Connect your wallet
3. Try issuing a credential
4. Verify the credential
5. Check event streaming is working

## Troubleshooting

### Contract Deployment Issues

**Error: "account not found"**
- Solution: Fund your deployer account with Friendbot

**Error: "insufficient balance"**
- Solution: Ensure you have at least 1 XLM for fees

**Error: "WASM file not found"**
- Solution: Build contracts first: `cargo build --target wasm32-unknown-unknown --release`

### Frontend Issues

**Error: "Contract not deployed"**
- Solution: Check `.env` file has correct contract IDs
- Verify contracts are deployed on testnet

**Error: "Failed to connect wallet"**
- Solution: Ensure wallet extension is installed
- Check you're on testnet network

**Transaction fails**
- Check account has sufficient XLM balance
- Verify contract IDs are correct
- Check Stellar Expert for transaction details

### CI/CD Issues

**Build fails in GitHub Actions**
- Check Rust toolchain is correct version
- Verify Node.js version compatibility
- Review workflow logs for specific errors

## Mainnet Deployment

⚠️ **Before deploying to mainnet:**

1. **Audit Contracts**: Have contracts professionally audited
2. **Test Thoroughly**: Run comprehensive tests on testnet
3. **Update Network Config**:
   ```env
   VITE_NETWORK=PUBLIC
   VITE_HORIZON_URL=https://horizon.stellar.org
   VITE_SOROBAN_RPC_URL=https://soroban-rpc.stellar.org
   VITE_NETWORK_PASSPHRASE=Public Global Stellar Network ; September 2015
   ```
4. **Fund Mainnet Account**: Use real XLM
5. **Deploy Contracts**: Follow same process with `--network mainnet`

## Support

- Stellar Discord: https://discord.gg/stellar
- Stellar Docs: https://developers.stellar.org
- Soroban Docs: https://soroban.stellar.org

---

**Need Help?** Open an issue on GitHub or consult the Stellar community.
