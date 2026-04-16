export const REQUEST_BODY: Record<string, Record<string, any>> = {
  Singapore: {
    Retail:    {
        "header": {
            "ctry": "SG",
            "msgId": "M200226155115883",
            "orgId": "MONEYMAX",
            "timeStamp": "2026-02-20T16:13:10.360"
        },
        "txnInfo": {
            "rmtInf": {
                "addtlInf": "testing dummy ICN",
                "paymentDetails": "testing payment details 02"
            },
            "amtDtls": {
                "txnAmt": 800.0,
                "txnCcy": "SGD"
            },
            "txnDate": "2026-02-20",
            "txnType": "INWARD PAYNOW",
            "valueDt": "2026-02-20",
            "txnRefId": "26022012111rf003",
            "senderParty": {
                "name": "Testing sender2",
                "senderBankId": "OCBCSGSGXXX"
            },
            "receivingParty": {
                "name": "MONEYMAX PTE. LTD",
                "accountNo": "0039144784"
            },
        }
    },
    Customer:  { 
        "header": { 
            "ctry": "SG", 
            "msgId": "M270226145527735", 
            "orgId": "MONEYMAXMAX", 
            "timeStamp": "2026-02-27T14:56:47.692" 
        }, 
        "txnInfo": { 
            "rmtInf": { 
                "addtlInf": "tesing dummy MAX ICN", 
                "paymentDetails": "testing payment details 01" 
            }, 
            "amtDtls": { 
                "txnAmt": 800.0, 
                "txnCcy": "SGD" 
            }, 
            "txnDate": "2026-02-27",
            "txnType": "INWARD PAYNOW", 
            "valueDt": "2026-02-27", 
            "txnRefId": "26022612111ref700", 
            "senderParty": { 
                "name": "Testing sender1", 
                "senderBankId": "SCBLSG22XXX" 
            }, 
            "receivingParty": { 
                "name": "MONEYMAX PTE. LTD", 
                "accountNo": "8856544478411" 
            }, 
        } 
    },
  },
  Malaysia: {
    'OCBC ICN':    {
        "RequestBody": {
            "Amount": 800,
            "ChequeNo": "0000000",
            "AccountID": "2026020908025372",
            "PostDateTime": "2026-03-05T14:59:42.000+08:00",
            "AccountNumber": "9011511536",
            "ValueDateTime": "2026-03-05T00:00:00.000+08:00",
            "NotificationID": "91f5944811ea4eeb99b0f1d6ae2bef67",
            "AccountCurrency": "MYR",
            "BankReferenceNo": "26030507544B6E66588D70B2F4530B08",
            "CreationDateTime": "2026-03-05T14:59:44.557+08:00",
            "CreditDebitIndicator": "C",
            "StatementDetailsInfo1": "DUITNOW QR",
            "StatementDetailsInfo2": "OCB",
            "StatementDetailsInfo3": "CASA",
            "StatementDetailsInfo4": "PAYNET25",
            "EndToEndIdentification": "20260305OCBCMYKL030OQR10089678",
            "TransactionDescription": "P2M QR ON-US",
            "PartnerTransactionReference": "QR Payment",
        }
    },
  },
};