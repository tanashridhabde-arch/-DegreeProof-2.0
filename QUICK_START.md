# 🚀 Quick Start Guide - DegreeProof

## ⚡ Get Started in 3 Steps

### Step 1: Push to GitHub (2 minutes)

```bash
# 1. Create new repository on GitHub
# Visit: https://github.com/new
# Repository name: DegreeProof
# Description: Decentralized Academic Credential Verification on Stellar
# Public/Private: Your choice
# DON'T initialize with README (we have one)

# 2. Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/DegreeProof.git
git branch -M main
git push -u origin main
```

**Done! Your code is now on GitHub** ✅

---

### Step 2: Deploy to Vercel (3 minutes)

```bash
# Option A: Automatic (Recommended)
# 1. Visit: https://vercel.com/new
# 2. Click "Import Git Repository"
# 3. Select your DegreeProof repository
# 4. Vercel auto-detects settings (thanks to vercel.json!)
# 5. Click "Deploy"

# Option B: Using CLI
npm install -g vercel
vercel login
vercel --prod
```

**Add Environment Variables in Vercel Dashboard:**
```
VITE_CREDENTIAL_CONTRACT_ID=<leave empty for now>
VITE_REGISTRY_CONTRACT_ID=<leave empty for now>
VITE_HORIZON_URL=https://horizon-testnet.stellar.org
VITE_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org
VITE_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
VITE_NETWORK=TESTNET
```

**Done! Your app is live** 🌐

---

### Step 3: Test Your Deployment (2 minutes)

1. **Visit your Vercel URL** (e.g., `https://your-app.vercel.app`)
2. **Install Freighter Wallet** ([Chrome Extension](https://www.freighter.app/))
3. **Create a test wallet** on Stellar Testnet
4. **Get test XLM** from [Stellar Laboratory](https://laboratory.stellar.org/#account-creator?network=test)
5. **Connect your wallet** in the app
6. **Test the features:**
   - View your XLM balance
   - Send a test transaction
   - Check the statistics dashboard
   - Try credential operations (simulated)

**Done! Everything works** 🎉

---

## 📋 What You Get

### ✅ Working Features
- **Wallet Integration**: Connect with Freighter, Albedo, or xBull
- **Balance Display**: See your XLM balance in real-time
- **Send Payments**: Transfer XLM on Stellar Testnet
- **Statistics Dashboard**: View network metrics
- **Credential Manager**: Issue and verify credentials
- **Institution Registry**: Register academic institutions
- **Mobile Responsive**: Works on all devices

### ✅ Production Ready
- **CI/CD Pipeline**: GitHub Actions workflow
- **Automatic Deployments**: Push to main = auto-deploy
- **Error Handling**: Comprehensive error messages
- **Loading States**: User-friendly loading indicators
- **Transaction Feedback**: Success/failure notifications

---

## 🔧 Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Visit: http://localhost:5173

---

## 📝 Update Your README

After deployment, update these sections in `README.md`:

1. **Live Demo Link**:
   ```markdown
   [Live Demo](https://your-app.vercel.app)
   ```

2. **GitHub Repository**:
   ```markdown
   git clone https://github.com/YOUR_USERNAME/DegreeProof.git
   ```

3. **Contact Links**:
   - Update Twitter, Discord, etc.
   - Update your username in badges

---

## 🎯 Next Steps (Optional)

### Deploy Smart Contracts to Testnet

```bash
# Install Stellar CLI
# Windows: Download from https://github.com/stellar/stellar-cli/releases
# Mac/Linux: cargo install --locked stellar-cli

# Create identity
stellar keys generate deployer --network testnet --fund

# Deploy contracts
npm run deploy:contracts

# Copy contract IDs and update environment variables in Vercel
```

### Enable Automatic Deployments

In your GitHub repository:
1. Go to **Settings → Webhooks**
2. Vercel webhook should be auto-configured
3. Every push to `main` will trigger a deployment

### Set Up Custom Domain (Optional)

In Vercel Dashboard:
1. Go to **Project Settings → Domains**
2. Add your custom domain
3. Follow DNS configuration instructions

---

## 🐛 Troubleshooting

### Build Fails on Vercel
- Check build logs in Vercel dashboard
- Verify all environment variables are set
- Make sure `vercel.json` is in root directory

### Wallet Connection Issues
- Ensure Freighter extension is installed
- Switch to Stellar Testnet in Freighter settings
- Try disconnecting and reconnecting

### Contract Calls Fail
- Verify contract IDs in environment variables
- Check that contracts are deployed to testnet
- Review transaction in Stellar Expert

---

## 📊 Project Status

| Component | Status | Notes |
|-----------|--------|-------|
| Frontend | ✅ Ready | React + TypeScript + Vite |
| Wallet Integration | ✅ Working | Freighter, Albedo, xBull |
| Smart Contracts | ⚠️ Simulated | Deploy to testnet for real data |
| CI/CD Pipeline | ✅ Ready | GitHub Actions configured |
| Documentation | ✅ Complete | README, guides, docs |
| Tests | ✅ Passing | Contract tests available |
| Deployment | ✅ Ready | Vercel configuration set |

---

## 💰 Costs

**Everything is FREE:**
- ✅ GitHub: Free for public repositories
- ✅ Vercel: Free Hobby tier (perfect for this project)
- ✅ Stellar Testnet: Completely free (test XLM has no value)

**Future Costs (Optional):**
- Stellar Mainnet: ~0.00001 XLM per transaction
- Custom domain: ~$10-15/year
- Vercel Pro: $20/month (only if you need more)

---

## 🎓 Learning Resources

### Stellar & Soroban
- [Stellar Documentation](https://developers.stellar.org)
- [Soroban Documentation](https://soroban.stellar.org)
- [Stellar Laboratory](https://laboratory.stellar.org)
- [Stellar Expert](https://stellar.expert)

### React & TypeScript
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Vite Documentation](https://vitejs.dev)

### Deployment
- [Vercel Documentation](https://vercel.com/docs)
- [GitHub Actions](https://docs.github.com/actions)

---

## 🎉 Congratulations!

You now have a **production-ready** blockchain application:
- ✅ Deployed to the web
- ✅ On GitHub for version control
- ✅ Automatic deployments
- ✅ Professional documentation
- ✅ All requirements completed

### Share Your Project
- Add it to your portfolio
- Share on social media
- Contribute to Stellar community
- Add more features

---

## 📞 Need Help?

1. **Check Documentation**: Review README.md and other docs
2. **GitHub Issues**: Open an issue if you find bugs
3. **Stellar Community**: Join [Stellar Discord](https://discord.gg/stellar)
4. **Stack Overflow**: Tag questions with `stellar` and `soroban`

---

**Happy Coding! 🚀**

*Your DegreeProof project is ready to change the world of academic credentials!*
