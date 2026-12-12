var fp=Object.defineProperty;var fo=(r,e)=>()=>(r&&(e=r(r=0)),e);var gp=(r,e)=>{for(var t in e)fp(r,t,{get:e[t],enumerable:!0})};async function Es(r){let e=r instanceof ArrayBuffer?r:await new Response(r).arrayBuffer(),t=new Uint8Array(e,0,Math.min(2,e.byteLength));if(t[0]!==31||t[1]!==139)return e;if(typeof DecompressionStream>"u"){let i="../vendor/fflate/gunzip.js",{gunzipSync:n}=await import(i);return n(new Uint8Array(e)).buffer}return new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var lc=fo(()=>{});var Bi,Ts=fo(()=>{Bi=(function(){"use strict";var r="B9h79tEBBBE8fV9gBB9gVUUUUUEU9gIUUUB9gEUEU9gIUUUEUIKQBEEEDDDILLVIEBEOWEUEC+Q/IEKR/LEdO9tw9t9vv95DBh9f9f939h79t9f9j9h229f9jT9vv7BB8a9tw79o9v9wT9f9kw9j9v9kw9WwvTw949C919m9mwvBEy9tw79o9v9wT9f9kw9j9v9kw69u9kw949C919m9mwvBDe9tw79o9v9wT9f9kw9j9v9kw69u9kw949Twg91w9u9jwBIl9tw79o9v9wT9f9kw9j9v9kws9p2Twv9P9jTBLk9tw79o9v9wT9f9kw9j9v9kws9p2Twv9R919hTBVl9tw79o9v9wT9f9kw9j9v9kws9p2Twvt949wBOL79iv9rBRQ+p8yQDBK/3SEZU8jJJJJBCJ/EB9rGV8kJJJJBC9+HODNADCEFAL0MBCUHOAIrBBC+gE9HMBAVAIALFGRAD9rADZ1JJJBHWCJ/ABAD9uHOAICEFHLDNADtMBAOC/wfBgGOCJDAOCJD6eHdCBHQINAQAE9PMEAdAEAQ9rAQAdFAE6eGKCSFGOCL4CIFCD4HXDNDNDNDNAOC9wgGMtMBCBHpCEHSAWCJDFHZALHhINARAh9rAX6MIDNARAhAXFGL9rCk6MBCZHOINAWCJ/CBFAOGIFGOC9wFHoDNDNDNDNDNAhAIC9wFGaCO4FrBBAaCI4COg4CIgpLBEDIBKAo9CB83IBAoCWF9CB83IBXIKAoALrBLALrBBGaCO4GcAcCIsGce86BBAOCgFALCLFAcFGorBBAaCL4CIgGcAcCIsGce86BBAOCvFAoAcFGorBBAaCD4CIgGcAcCIsGce86BBAOC7FAoAcFGorBBAaCIgGaAaCIsGae86BBAOCTFAoAaFGarBBALrBEGoCO4GcAcCIsGce86BBAOC91FAaAcFGarBBAoCL4CIgGcAcCIsGce86BBAOC4FAaAcFGarBBAoCD4CIgGcAcCIsGce86BBAOC93FAaAcFGarBBAoCIgGoAoCIsGoe86BBAOC94FAaAoFGarBBALrBDGoCO4GcAcCIsGce86BBAOC95FAaAcFGarBBAoCL4CIgGcAcCIsGce86BBAOC96FAaAcFGarBBAoCD4CIgGcAcCIsGce86BBAOC97FAaAcFGarBBAoCIgGoAoCIsGoe86BBAOC98FAaAoFGorBBALrBIGLCO4GaAaCIsGae86BBAOC99FAoAaFGorBBALCL4CIgGaAaCIsGae86BBAOC9+FAoAaFGorBBALCD4CIgGaAaCIsGae86BBAOCUFAoAaFGOrBBALCIgGLALCIsGLe86BBAOALFHLXDKAoALrBWALrBBGaCL4GcAcCSsGce86BBAOCgFALCWFAcFGorBBAaCSgGaAaCSsGae86BBAOCvFAoAaFGorBBALrBEGaCL4GcAcCSsGce86BBAOC7FAoAcFGorBBAaCSgGaAaCSsGae86BBAOCTFAoAaFGorBBALrBDGaCL4GcAcCSsGce86BBAOC91FAoAcFGorBBAaCSgGaAaCSsGae86BBAOC4FAoAaFGorBBALrBIGaCL4GcAcCSsGce86BBAOC93FAoAcFGorBBAaCSgGaAaCSsGae86BBAOC94FAoAaFGorBBALrBLGaCL4GcAcCSsGce86BBAOC95FAoAcFGorBBAaCSgGaAaCSsGae86BBAOC96FAoAaFGorBBALrBVGaCL4GcAcCSsGce86BBAOC97FAoAcFGorBBAaCSgGaAaCSsGae86BBAOC98FAoAaFGorBBALrBOGaCL4GcAcCSsGce86BBAOC99FAoAcFGorBBAaCSgGaAaCSsGae86BBAOC9+FAoAaFGorBBALrBRGLCL4GaAaCSsGae86BBAOCUFAoAaFGOrBBALCSgGLALCSsGLe86BBAOALFHLXEKAoAL8pBB83BBAoCWFALCWF8pBB83BBALCZFHLKDNAIAM9PMBAICZFHOARAL9rCl0MEKKAIAM6MIALtMIDNAKtMBAWApFrBBHoCBHOAZHIINAIAWCJ/CBFAOFrBBGaCE4CBAaCEg9r7AoFGo86BBAIADFHIAOCEFGOAK9HMBKKAZCEFHZApCEFGpAD6HSALHhApAD9HMEXVKKCBHLASCEgMDXIKALAXAD2FHcDNAKtMBCBHhCEHSAWCJDFHMINARAL9rAX6MIALtMDALAXFHLAWAhFrBBHoCBHOAMHIINAIAWCJ/CBFAOFrBBGaCE4CBAaCEg9r7AoFGo86BBAIADFHIAOCEFGOAK9HMBKAMCEFHMAhCEFGhAD6HSAhAD9HMBKAcHLXIKCBHOCEHSINARAL9rAX6MDALtMEALAXFHLAOCEFGOAD6HSADAO9HMBKAcHLXDKCBHLASCEgtMEKC9+HOXIKABAQAD2FAWCJDFAKAD2Z1JJJB8aAWAWCJDFAKCUFAD2FADZ1JJJB8aAKAQFHQALMBKC9+HOXEKCBC99ARAL9rADCAADCA0eseHOKAVCJ/EBF8kJJJJBAOK/YZEhU8jJJJJBC/AE9rGV8kJJJJBC9+HODNAECI9uGRChFAL0MBCUHOAIrBBGWC/wEgC/gE9HMBAWCSgGdCE0MBAVC/ABFCfECJEZ+JJJJB8aAVCuF9CU83IBAVC8wF9CU83IBAVCYF9CU83IBAVCAF9CU83IBAVCkF9CU83IBAVCZF9CU83IBAV9CU83IWAV9CU83IBAIALFC9wFHQAICEFGWARFHODNAEtMBCMCSAdCEseHKCBHXCBHMCBHdCBHICBHLINDNAOAQ9NMBC9+HOXIKDNDNAWrBBGRC/vE0MBAVC/ABFALARCL4CU7FCSgCITFGpYDLHSApYDBHZDNARCSgGpAK9PMBAVAIARCU7FCSgCDTFYDBAXApeHRAptHpDNDNADCD9HMBABAdCETFGhAZ87EBAhCDFAS87EBAhCLFAR87EBXEKABAdCDTFGhAZbDBAhCLFASbDBAhCWFARbDBKAXApFHXAVC/ABFALCITFGhARbDBAhASbDLAVAICDTFARbDBAVC/ABFALCEFCSgGLCITFGhAZbDBAhARbDLAIApFHIALCEFHLXDKDNDNApCSsMBAMApFApC987FCEFHMXEKAOCEFHRAO8sBBGpCfEgHhDNDNApCU9MMBARHOXEKAOCVFHOAhCfBgHhCRHpDNINAR8sBBGoCfBgApTAhvHhAoCU9KMEARCEFHRApCRFGpC8j9HMBXDKKARCEFHOKAhCE4CBAhCEg9r7AMFHMKDNDNADCD9HMBABAdCETFGRAZ87EBARCDFAS87EBARCLFAM87EBXEKABAdCDTFGRAZbDBARCLFASbDBARCWFAMbDBKAVC/ABFALCITFGRAMbDBARASbDLAVAICDTFAMbDBAVC/ABFALCEFCSgGLCITFGRAZbDBARAMbDLAICEFHIALCEFHLXEKDNARCPE0MBAXCEFGoAVAIAQARCSgFrBBGpCL49rCSgCDTFYDBApCZ6GheHRAVAIAp9rCSgCDTFYDBAoAhFGSApCSgGoeHpAotHoDNDNADCD9HMBABAdCETFGZAX87EBAZCDFAR87EBAZCLFAp87EBXEKABAdCDTFGZAXbDBAZCLFARbDBAZCWFApbDBKAVAICDTFAXbDBAVC/ABFALCITFGZARbDBAZAXbDLAVAICEFGICSgCDTFARbDBAVC/ABFALCEFCSgCITFGZApbDBAZARbDLAVAIAhFCSgGICDTFApbDBAVC/ABFALCDFCSgGLCITFGRAXbDBARApbDLALCEFHLAIAoFHIASAoFHXXEKAXCBAOrBBGZeGaARC/+EsGRFHSAZCSgHcAZCL4HxDNDNAZCS0MBASCEFHoXEKASHoAVAIAx9rCSgCDTFYDBHSKDNDNAcMBAoCEFHXXEKAoHXAVAIAZ9rCSgCDTFYDBHoKDNDNARtMBAOCEFHRXEKAOCDFHRAO8sBEGhCfEgHpDNAhCU9KMBAOCOFHaApCfBgHpCRHODNINAR8sBBGhCfBgAOTApvHpAhCU9KMEARCEFHRAOCRFGOC8j9HMBKAaHRXEKARCEFHRKApCE4CBApCEg9r7AMFGMHaKDNDNAxCSsMBARHpXEKARCEFHpAR8sBBGOCfEgHhDNAOCU9KMBARCVFHSAhCfBgHhCRHODNINAp8sBBGRCfBgAOTAhvHhARCU9KMEApCEFHpAOCRFGOC8j9HMBKASHpXEKApCEFHpKAhCE4CBAhCEg9r7AMFGMHSKDNDNAcCSsMBApHOXEKApCEFHOAp8sBBGRCfEgHhDNARCU9KMBApCVFHoAhCfBgHhCRHRDNINAO8sBBGpCfBgARTAhvHhApCU9KMEAOCEFHOARCRFGRC8j9HMBKAoHOXEKAOCEFHOKAhCE4CBAhCEg9r7AMFGMHoKDNDNADCD9HMBABAdCETFGRAa87EBARCDFAS87EBARCLFAo87EBXEKABAdCDTFGRAabDBARCLFASbDBARCWFAobDBKAVC/ABFALCITFGRASbDBARAabDLAVAICDTFAabDBAVC/ABFALCEFCSgCITFGRAobDBARASbDLAVAICEFGICSgCDTFASbDBAVC/ABFALCDFCSgCITFGRAabDBARAobDLAVAIAZCZ6AxCSsvFGICSgCDTFAobDBAIActAcCSsvFHIALCIFHLKAWCEFHWALCSgHLAICSgHIAdCIFGdAE6MBKKCBC99AOAQseHOKAVC/AEF8kJJJJBAOK+LLEVU8jJJJJBCZ9rHVC9+HODNAECVFAL0MBCUHOAIrBBC/+EgC/QE9HMBAV9CB83IWAICEFHRAIALFC98FHWDNAEtMBDNADCDsMBCBHdINDNARAW6MBC9+SKARCEFHOAR8sBBGLCfEgHIDNDNALCU9MMBAOHRXEKARCVFHRAICfBgHICRHLDNINAO8sBBGDCfBgALTAIvHIADCU9KMEAOCEFHOALCRFGLC8j9HMBXDKKAOCEFHRKABAdCDTFAICD4CBAICE4CEg9r7AVCWFAICEgCDTvGOYDBFGLbDBAOALbDBAdCEFGdAE9HMBXDKKCBHdINDNARAW6MBC9+SKARCEFHOAR8sBBGLCfEgHIDNDNALCU9MMBAOHRXEKARCVFHRAICfBgHICRHLDNINAO8sBBGDCfBgALTAIvHIADCU9KMEAOCEFHOALCRFGLC8j9HMBXDKKAOCEFHRKABAdCETFAICD4CBAICE4CEg9r7AVCWFAICEgCDTvGOYDBFGL87EBAOALbDBAdCEFGdAE9HMBKKCBC99ARAWseHOKAOK+lVOEUE99DUD99EUD99DNDNADCL9HMBAEtMEINDNDNABCDFGD8sBB+yAB8sBBGI+yGL+L+TABCEFGV8sBBGO+yGR+L+TGWjBB/+9CAWAWnjBBBBAWAWjBBBB9gGdeGQ+MGKAQAICB9IeALmGWAWnAKAQAOCB9IeARmGQAQnmm+R+VGLnjBBBzjBBB+/AdemGR+LjBBB9P9dtMBAR+oHIXEKCJJJJ94HIKADAI86BBDNDNAQALnjBBBzjBBB+/AQjBBBB9gemGQ+LjBBB9P9dtMBAQ+oHDXEKCJJJJ94HDKAVAD86BBDNDNAWALnjBBBzjBBB+/AWjBBBB9gemGW+LjBBB9P9dtMBAW+oHDXEKCJJJJ94HDKABAD86BBABCLFHBAECUFGEMBXDKKAEtMBINDNDNABCLFGD8uEB+yAB8uEBGI+yGL+L+TABCDFGV8uEBGO+yGR+L+TGWjB/+fsAWAWnjBBBBAWAWjBBBB9gGdeGQ+MGKAQAICB9IeALmGWAWnAKAQAOCB9IeARmGQAQnmm+R+VGLnjBBBzjBBB+/AdemGR+LjBBB9P9dtMBAR+oHIXEKCJJJJ94HIKADAI87EBDNDNAQALnjBBBzjBBB+/AQjBBBB9gemGQ+LjBBB9P9dtMBAQ+oHDXEKCJJJJ94HDKAVAD87EBDNDNAWALnjBBBzjBBB+/AWjBBBB9gemGW+LjBBB9P9dtMBAW+oHDXEKCJJJJ94HDKABAD87EBABCWFHBAECUFGEMBKKK/SILIUI99IUE99DNAEtMBCBHIABHLINDNDNj/zL81zALCOF8uEBGVCIv+y+VGOAL8uEB+ynGRjB/+fsnjBBBzjBBB+/ARjBBBB9gemGW+LjBBB9P9dtMBAW+oHdXEKCJJJJ94HdKALCLF8uEBHQALCDF8uEBHKABAVCEFCIgAIvCETFAd87EBDNDNAOAK+ynGWjB/+fsnjBBBzjBBB+/AWjBBBB9gemGX+LjBBB9P9dtMBAX+oHKXEKCJJJJ94HKKABAVCDFCIgAIvCETFAK87EBDNDNAOAQ+ynGOjB/+fsnjBBBzjBBB+/AOjBBBB9gemGX+LjBBB9P9dtMBAX+oHQXEKCJJJJ94HQKABAVCUFCIgAIvCETFAQ87EBDNDNjBBJzARARn+TAWAWn+TAOAOn+TGRjBBBBARjBBBB9ge+RjB/+fsnjBBBzmGR+LjBBB9P9dtMBAR+oHQXEKCJJJJ94HQKABAVCIgAIvCETFAQ87EBALCWFHLAICLFHIAECUFGEMBKKK9MBDNADCD4AE2GEtMBINABABYDBGDCWTCW91+yADCE91CJJJ/8IFCJJJ98g++nuDBABCLFHBAECUFGEMBKKK9TEIUCBCBYDJ1JJBGEABCIFC98gFGBbDJ1JJBDNDNABzBCZTGD9NMBCUHIABAD9rCffIFCZ4NBCUsMEKAEHIKAIK/lEEEUDNDNAEABvCIgtMBABHIXEKDNDNADCZ9PMBABHIXEKABHIINAIAEYDBbDBAICLFAECLFYDBbDBAICWFAECWFYDBbDBAICXFAECXFYDBbDBAICZFHIAECZFHEADC9wFGDCS0MBKKADCL6MBINAIAEYDBbDBAECLFHEAICLFHIADC98FGDCI0MBKKDNADtMBINAIAErBB86BBAICEFHIAECEFHEADCUFGDMBKKABK/AEEDUDNDNABCIgtMBABHIXEKAECfEgC+B+C+EW2HLDNDNADCZ9PMBABHIXEKABHIINAIALbDBAICXFALbDBAICWFALbDBAICLFALbDBAICZFHIADC9wFGDCS0MBKKADCL6MBINAIALbDBAICLFHIADC98FGDCI0MBKKDNADtMBINAIAE86BBAICEFHIADCUFGDMBKKABKKKEBCJWKLZ9kBB",e="B9h79tEBBBEkL9gBB9gVUUUUUEU9gIUUUB9gEUEUIKQBBEBEEDDDILVE9wEEEVIEBEOWEUEC+Q/aEKR/LEdO9tw9t9vv95DBh9f9f939h79t9f9j9h229f9jT9vv7BB8a9tw79o9v9wT9f9kw9j9v9kw9WwvTw949C919m9mwvBDy9tw79o9v9wT9f9kw9j9v9kw69u9kw949C919m9mwvBLe9tw79o9v9wT9f9kw9j9v9kw69u9kw949Twg91w9u9jwBVl9tw79o9v9wT9f9kw9j9v9kws9p2Twv9P9jTBOk9tw79o9v9wT9f9kw9j9v9kws9p2Twv9R919hTBRl9tw79o9v9wT9f9kw9j9v9kws9p2Twvt949wBWL79iv9rBdQ/T9TQLBZIK9+EVU8jJJJJBCZ9rHBCBHEINCBHDCBHIINABCWFADFAICJUAEAD4CEgGLe86BBAIALFHIADCEFGDCW9HMBKAEC+Q+YJJBFAI86BBAECITC+Q1JJBFAB8pIW83IBAECEFGECJD9HMBKK/H8jLhUD97EUO978jJJJJBCJ/KB9rGV8kJJJJBC9+HODNADCEFAL0MBCUHOAIrBBC+gE9HMBAVAIALFGRAD9rAD/8QBBCJ/ABAD9uHOAICEFHLDNADtMBAOC/wfBgGOCJDAOCJD6eHWCBHdINAdAE9PMEAWAEAd9rAdAWFAE6eGQCSFGOC9wgGKCI2HXAKCETHMAOCL4CIFCD4HpABAdAD2FHSCBHZDNINCEHhALHoCBHaDNINARAo9rAp6MIAVCJ/CBFAaAK2FHcAoApFHLCBHIDNAKC/AB6MBARAL9rC/gB6MBCBHOINAcAOFHIDNDNDNDNDNAoAOCO4FrBBGxCIgpLBEDIBKAIPXBBBBBBBBBBBBBBBBPKLBXIKAIALPBBLALPBBBGqCLP+MEAqPMBZEhDoIaLcVxOqRlGqCDP+MEAqPMBZEhDoIaLcVxOqRlPXIIIIIIIIIIIIIIIIP9OGlPXIIIIIIIIIIIIIIIIP8jGqP5B9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBAkC+Q+YJJBFPBBBGyAyPMBBBBBBBBBBBBBBBBAqP5E9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBP9uPMBEDILVORZhoacxqlPpAlAqP9SPKLBALCLFAyPqBFAkC+Q+YJJBFrBBFHLXDKAIALPBBWALPBBBGqCLP+MEAqPMBZEhDoIaLcVxOqRlPXSSSSSSSSSSSSSSSSP9OGlPXSSSSSSSSSSSSSSSSP8jGqP5B9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBAkC+Q+YJJBFPBBBGyAyPMBBBBBBBBBBBBBBBBAqP5E9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBP9uPMBEDILVORZhoacxqlPpAlAqP9SPKLBALCWFAyPqBFAkC+Q+YJJBFrBBFHLXEKAIALPBBBPKLBALCZFHLKDNDNDNDNDNAxCD4CIgpLBEDIBKAIPXBBBBBBBBBBBBBBBBPKLZXIKAIALPBBLALPBBBGqCLP+MEAqPMBZEhDoIaLcVxOqRlGqCDP+MEAqPMBZEhDoIaLcVxOqRlPXIIIIIIIIIIIIIIIIP9OGlPXIIIIIIIIIIIIIIIIP8jGqP5B9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBAkC+Q+YJJBFPBBBGyAyPMBBBBBBBBBBBBBBBBAqP5E9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBP9uPMBEDILVORZhoacxqlPpAlAqP9SPKLZALCLFAyPqBFAkC+Q+YJJBFrBBFHLXDKAIALPBBWALPBBBGqCLP+MEAqPMBZEhDoIaLcVxOqRlPXSSSSSSSSSSSSSSSSP9OGlPXSSSSSSSSSSSSSSSSP8jGqP5B9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBAkC+Q+YJJBFPBBBGyAyPMBBBBBBBBBBBBBBBBAqP5E9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBP9uPMBEDILVORZhoacxqlPpAlAqP9SPKLZALCWFAyPqBFAkC+Q+YJJBFrBBFHLXEKAIALPBBBPKLZALCZFHLKDNDNDNDNDNAxCL4CIgpLBEDIBKAIPXBBBBBBBBBBBBBBBBPKLAXIKAIALPBBLALPBBBGqCLP+MEAqPMBZEhDoIaLcVxOqRlGqCDP+MEAqPMBZEhDoIaLcVxOqRlPXIIIIIIIIIIIIIIIIP9OGlPXIIIIIIIIIIIIIIIIP8jGqP5B9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBAkC+Q+YJJBFPBBBGyAyPMBBBBBBBBBBBBBBBBAqP5E9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBP9uPMBEDILVORZhoacxqlPpAlAqP9SPKLAALCLFAyPqBFAkC+Q+YJJBFrBBFHLXDKAIALPBBWALPBBBGqCLP+MEAqPMBZEhDoIaLcVxOqRlPXSSSSSSSSSSSSSSSSP9OGlPXSSSSSSSSSSSSSSSSP8jGqP5B9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBAkC+Q+YJJBFPBBBGyAyPMBBBBBBBBBBBBBBBBAqP5E9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBP9uPMBEDILVORZhoacxqlPpAlAqP9SPKLAALCWFAyPqBFAkC+Q+YJJBFrBBFHLXEKAIALPBBBPKLAALCZFHLKDNDNDNDNDNAxCO4pLBEDIBKAIPXBBBBBBBBBBBBBBBBPKL8wXIKAIALPBBLALPBBBGqCLP+MEAqPMBZEhDoIaLcVxOqRlGqCDP+MEAqPMBZEhDoIaLcVxOqRlPXIIIIIIIIIIIIIIIIP9OGlPXIIIIIIIIIIIIIIIIP8jGqP5B9CJf/8/4/w/g/AB9+9Cu1+nGxCITC+Q1JJBFPBIBAxC+Q+YJJBFPBBBGyAyPMBBBBBBBBBBBBBBBBAqP5E9CJf/8/4/w/g/AB9+9Cu1+nGxCITC+Q1JJBFPBIBP9uPMBEDILVORZhoacxqlPpAlAqP9SPKL8wALCLFAyPqBFAxC+Q+YJJBFrBBFHLXDKAIALPBBWALPBBBGqCLP+MEAqPMBZEhDoIaLcVxOqRlPXSSSSSSSSSSSSSSSSP9OGlPXSSSSSSSSSSSSSSSSP8jGqP5B9CJf/8/4/w/g/AB9+9Cu1+nGxCITC+Q1JJBFPBIBAxC+Q+YJJBFPBBBGyAyPMBBBBBBBBBBBBBBBBAqP5E9CJf/8/4/w/g/AB9+9Cu1+nGxCITC+Q1JJBFPBIBP9uPMBEDILVORZhoacxqlPpAlAqP9SPKL8wALCWFAyPqBFAxC+Q+YJJBFrBBFHLXEKAIALPBBBPKL8wALCZFHLKAOC/ABFHIAOCJEFAK0MEAIHOARAL9rC/fB0MBKKDNDNAIAK9PMBAICI4HOINARAL9rCk6MDAcAIFHxDNDNDNDNDNAoAICO4FrBBAOCOg4CIgpLBEDIBKAxPXBBBBBBBBBBBBBBBBPKLBXIKAxALPBBLALPBBBGqCLP+MEAqPMBZEhDoIaLcVxOqRlGqCDP+MEAqPMBZEhDoIaLcVxOqRlPXIIIIIIIIIIIIIIIIP9OGlPXIIIIIIIIIIIIIIIIP8jGqP5B9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBAkC+Q+YJJBFPBBBGyAyPMBBBBBBBBBBBBBBBBAqP5E9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBP9uPMBEDILVORZhoacxqlPpAlAqP9SPKLBALCLFAyPqBFAkC+Q+YJJBFrBBFHLXDKAxALPBBWALPBBBGqCLP+MEAqPMBZEhDoIaLcVxOqRlPXSSSSSSSSSSSSSSSSP9OGlPXSSSSSSSSSSSSSSSSP8jGqP5B9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBAkC+Q+YJJBFPBBBGyAyPMBBBBBBBBBBBBBBBBAqP5E9CJf/8/4/w/g/AB9+9Cu1+nGkCITC+Q1JJBFPBIBP9uPMBEDILVORZhoacxqlPpAlAqP9SPKLBALCWFAyPqBFAkC+Q+YJJBFrBBFHLXEKAxALPBBBPKLBALCZFHLKAOCDFHOAICZFGIAK6MBKKALtMBAaCI6HhALHoAaCEFGOHaAOCLsMDXEKKCBHLAhCEgMDKDNAKtMBAVCJDFAZFHIAVAZFPBDBHyCBHxINAIAVCJ/CBFAxFGOPBLBGlCEP9tAlPXEEEEEEEEEEEEEEEEGqP9OP9hP9RGlAOAKFPBLBG8aCEP9tA8aAqP9OP9hP9RG8aPMBZEhDoIaLcVxOqRlGeAOAMFPBLBG3CEP9tA3AqP9OP9hP9RG3AOAXFPBLBG5CEP9tA5AqP9OP9hP9RG5PMBZEhDoIaLcVxOqRlG8ePMBEZhDIoaLVcxORqlGqAqPMBEDIBEDIBEDIBEDIAyP9uGyP9aDBBAIADFGOAyAqAqPMLVORLVORLVORLVORP9uGyP9aDBBAOADFGOAyAqAqPMWdQKWdQKWdQKWdQKP9uGyP9aDBBAOADFGOAyAqAqPMXMpSXMpSXMpSXMpSP9uGyP9aDBBAOADFGOAyAeA8ePMWdkyQK8aeXM35pS8e8fGqAqPMBEDIBEDIBEDIBEDIP9uGyP9aDBBAOADFGOAyAqAqPMLVORLVORLVORLVORP9uGyP9aDBBAOADFGOAyAqAqPMWdQKWdQKWdQKWdQKP9uGyP9aDBBAOADFGOAyAqAqPMXMpSXMpSXMpSXMpSP9uGyP9aDBBAOADFGOAyAlA8aPMWkdyQ8aKeX3M5p8eS8fGlA3A5PMWkdyQ8aKeX3M5p8eS8fG8aPMBEZhDIoaLVcxORqlGqAqPMBEDIBEDIBEDIBEDIP9uGyP9aDBBAOADFGOAyAqAqPMLVORLVORLVORLVORP9uGyP9aDBBAOADFGOAyAqAqPMWdQKWdQKWdQKWdQKP9uGyP9aDBBAOADFGOAyAqAqPMXMpSXMpSXMpSXMpSP9uGyP9aDBBAOADFGOAyAlA8aPMWdkyQK8aeXM35pS8e8fGqAqPMBEDIBEDIBEDIBEDIP9uGyP9aDBBAOADFGOAyAqAqPMLVORLVORLVORLVORP9uGyP9aDBBAOADFGOAyAqAqPMWdQKWdQKWdQKWdQKP9uGyP9aDBBAOADFGOAyAqAqPMXMpSXMpSXMpSXMpSP9uGyP9aDBBAOADFHIAxCZFGxAK6MBKKAZCLFGZAD6MBKASAVCJDFAQAD2/8QBBAVAVCJDFAQCUFAD2FAD/8QBBAQAdFHdC9+HOALMEXIKKC9+HOXEKCBC99ARAL9rADCAADCA0eseHOKAVCJ/KBF8kJJJJBAOKWBZ+BJJJBK/UZEhU8jJJJJBC/AE9rGV8kJJJJBC9+HODNAECI9uGRChFAL0MBCUHOAIrBBGWC/wEgC/gE9HMBAWCSgGdCE0MBAVC/ABFCfECJE/8KBAVCuF9CU83IBAVC8wF9CU83IBAVCYF9CU83IBAVCAF9CU83IBAVCkF9CU83IBAVCZF9CU83IBAV9CU83IWAV9CU83IBAIALFC9wFHQAICEFGWARFHODNAEtMBCMCSAdCEseHKCBHXCBHMCBHdCBHICBHLINDNAOAQ9NMBC9+HOXIKDNDNAWrBBGRC/vE0MBAVC/ABFALARCL4CU7FCSgCITFGpYDLHSApYDBHZDNARCSgGpAK9PMBAVAIARCU7FCSgCDTFYDBAXApeHRAptHpDNDNADCD9HMBABAdCETFGhAZ87EBAhCDFAS87EBAhCLFAR87EBXEKABAdCDTFGhAZbDBAhCLFASbDBAhCWFARbDBKAXApFHXAVC/ABFALCITFGhARbDBAhASbDLAVAICDTFARbDBAVC/ABFALCEFCSgGLCITFGhAZbDBAhARbDLAIApFHIALCEFHLXDKDNDNApCSsMBAMApFApC987FCEFHMXEKAOCEFHRAO8sBBGpCfEgHhDNDNApCU9MMBARHOXEKAOCVFHOAhCfBgHhCRHpDNINAR8sBBGoCfBgApTAhvHhAoCU9KMEARCEFHRApCRFGpC8j9HMBXDKKARCEFHOKAhCE4CBAhCEg9r7AMFHMKDNDNADCD9HMBABAdCETFGRAZ87EBARCDFAS87EBARCLFAM87EBXEKABAdCDTFGRAZbDBARCLFASbDBARCWFAMbDBKAVC/ABFALCITFGRAMbDBARASbDLAVAICDTFAMbDBAVC/ABFALCEFCSgGLCITFGRAZbDBARAMbDLAICEFHIALCEFHLXEKDNARCPE0MBAXCEFGoAVAIAQARCSgFrBBGpCL49rCSgCDTFYDBApCZ6GheHRAVAIAp9rCSgCDTFYDBAoAhFGSApCSgGoeHpAotHoDNDNADCD9HMBABAdCETFGZAX87EBAZCDFAR87EBAZCLFAp87EBXEKABAdCDTFGZAXbDBAZCLFARbDBAZCWFApbDBKAVAICDTFAXbDBAVC/ABFALCITFGZARbDBAZAXbDLAVAICEFGICSgCDTFARbDBAVC/ABFALCEFCSgCITFGZApbDBAZARbDLAVAIAhFCSgGICDTFApbDBAVC/ABFALCDFCSgGLCITFGRAXbDBARApbDLALCEFHLAIAoFHIASAoFHXXEKAXCBAOrBBGZeGaARC/+EsGRFHSAZCSgHcAZCL4HxDNDNAZCS0MBASCEFHoXEKASHoAVAIAx9rCSgCDTFYDBHSKDNDNAcMBAoCEFHXXEKAoHXAVAIAZ9rCSgCDTFYDBHoKDNDNARtMBAOCEFHRXEKAOCDFHRAO8sBEGhCfEgHpDNAhCU9KMBAOCOFHaApCfBgHpCRHODNINAR8sBBGhCfBgAOTApvHpAhCU9KMEARCEFHRAOCRFGOC8j9HMBKAaHRXEKARCEFHRKApCE4CBApCEg9r7AMFGMHaKDNDNAxCSsMBARHpXEKARCEFHpAR8sBBGOCfEgHhDNAOCU9KMBARCVFHSAhCfBgHhCRHODNINAp8sBBGRCfBgAOTAhvHhARCU9KMEApCEFHpAOCRFGOC8j9HMBKASHpXEKApCEFHpKAhCE4CBAhCEg9r7AMFGMHSKDNDNAcCSsMBApHOXEKApCEFHOAp8sBBGRCfEgHhDNARCU9KMBApCVFHoAhCfBgHhCRHRDNINAO8sBBGpCfBgARTAhvHhApCU9KMEAOCEFHOARCRFGRC8j9HMBKAoHOXEKAOCEFHOKAhCE4CBAhCEg9r7AMFGMHoKDNDNADCD9HMBABAdCETFGRAa87EBARCDFAS87EBARCLFAo87EBXEKABAdCDTFGRAabDBARCLFASbDBARCWFAobDBKAVC/ABFALCITFGRASbDBARAabDLAVAICDTFAabDBAVC/ABFALCEFCSgCITFGRAobDBARASbDLAVAICEFGICSgCDTFASbDBAVC/ABFALCDFCSgCITFGRAabDBARAobDLAVAIAZCZ6AxCSsvFGICSgCDTFAobDBAIActAcCSsvFHIALCIFHLKAWCEFHWALCSgHLAICSgHIAdCIFGdAE6MBKKCBC99AOAQseHOKAVC/AEF8kJJJJBAOK+LLEVU8jJJJJBCZ9rHVC9+HODNAECVFAL0MBCUHOAIrBBC/+EgC/QE9HMBAV9CB83IWAICEFHRAIALFC98FHWDNAEtMBDNADCDsMBCBHdINDNARAW6MBC9+SKARCEFHOAR8sBBGLCfEgHIDNDNALCU9MMBAOHRXEKARCVFHRAICfBgHICRHLDNINAO8sBBGDCfBgALTAIvHIADCU9KMEAOCEFHOALCRFGLC8j9HMBXDKKAOCEFHRKABAdCDTFAICD4CBAICE4CEg9r7AVCWFAICEgCDTvGOYDBFGLbDBAOALbDBAdCEFGdAE9HMBXDKKCBHdINDNARAW6MBC9+SKARCEFHOAR8sBBGLCfEgHIDNDNALCU9MMBAOHRXEKARCVFHRAICfBgHICRHLDNINAO8sBBGDCfBgALTAIvHIADCU9KMEAOCEFHOALCRFGLC8j9HMBXDKKAOCEFHRKABAdCETFAICD4CBAICE4CEg9r7AVCWFAICEgCDTvGOYDBFGL87EBAOALbDBAdCEFGdAE9HMBKKCBC99ARAWseHOKAOK+epLIUO97EUE978jJJJJBCA9rHIDNDNADCL9HMBDNAEC98gGLtMBCBHVABHDINADADPBBBGOCkP+rECkP+sEP/6EGRAOCWP+rECkP+sEP/6EARP/gEAOCZP+rECkP+sEP/6EGWP/gEP/kEP/lEGdPXBBBBBBBBBBBBBBBBP+2EGQARPXBBBJBBBJBBBJBBBJGKP9OP9RP/kEGRPXBB/+9CBB/+9CBB/+9CBB/+9CARARP/mEAdAdP/mEAWAQAWAKP9OP9RP/kEGRARP/mEP/kEP/kEP/jEP/nEGWP/mEPXBBN0BBN0BBN0BBN0GQP/kEPXfBBBfBBBfBBBfBBBP9OAOPXBBBfBBBfBBBfBBBfP9OP9QARAWP/mEAQP/kECWP+rEPXBfBBBfBBBfBBBfBBP9OP9QAdAWP/mEAQP/kECZP+rEPXBBfBBBfBBBfBBBfBP9OP9QPKBBADCZFHDAVCLFGVAL6MBKKALAE9PMEAIAECIgGVCDTGDvCBCZAD9r/8KBAIABALCDTFGLAD/8QBBDNAVtMBAIAIPBLBGOCkP+rECkP+sEP/6EGRAOCWP+rECkP+sEP/6EARP/gEAOCZP+rECkP+sEP/6EGWP/gEP/kEP/lEGdPXBBBBBBBBBBBBBBBBP+2EGQARPXBBBJBBBJBBBJBBBJGKP9OP9RP/kEGRPXBB/+9CBB/+9CBB/+9CBB/+9CARARP/mEAdAdP/mEAWAQAWAKP9OP9RP/kEGRARP/mEP/kEP/kEP/jEP/nEGWP/mEPXBBN0BBN0BBN0BBN0GQP/kEPXfBBBfBBBfBBBfBBBP9OAOPXBBBfBBBfBBBfBBBfP9OP9QARAWP/mEAQP/kECWP+rEPXBfBBBfBBBfBBBfBBP9OP9QAdAWP/mEAQP/kECZP+rEPXBBfBBBfBBBfBBBfBP9OP9QPKLBKALAIAD/8QBBSKDNAEC98gGXtMBCBHVABHDINADCZFGLALPBBBGOPXBBBBBBffBBBBBBffGKP9OADPBBBGdAOPMLVORXMpScxql358e8fPXfUBBfUBBfUBBfUBBP9OP/6EAdAOPMBEDIWdQKZhoaky8aeGOCZP+sEP/6EGRP/gEAOCZP+rECZP+sEP/6EGWP/gEP/kEP/lEGOPXB/+fsB/+fsB/+fsB/+fsAWAOPXBBBBBBBBBBBBBBBBP+2EGQAWPXBBBJBBBJBBBJBBBJGMP9OP9RP/kEGWAWP/mEAOAOP/mEARAQARAMP9OP9RP/kEGOAOP/mEP/kEP/kEP/jEP/nEGRP/mEPXBBN0BBN0BBN0BBN0GQP/kECZP+rEAWARP/mEAQP/kEPXffBBffBBffBBffBBP9OP9QGWAOARP/mEAQP/kEPXffBBffBBffBBffBBP9OGOPMWdkyQK8aeXM35pS8e8fP9QPKBBADAdAKP9OAWAOPMBEZhDIoaLVcxORqlP9QPKBBADCAFHDAVCLFGVAX6MBKKAXAE9PMBAIAECIgGVCITGDFCBCAAD9r/8KBAIABAXCITFGLAD/8QBBDNAVtMBAIAIPBLZGOPXBBBBBBffBBBBBBffGKP9OAIPBLBGdAOPMLVORXMpScxql358e8fPXfUBBfUBBfUBBfUBBP9OP/6EAdAOPMBEDIWdQKZhoaky8aeGOCZP+sEP/6EGRP/gEAOCZP+rECZP+sEP/6EGWP/gEP/kEP/lEGOPXB/+fsB/+fsB/+fsB/+fsAWAOPXBBBBBBBBBBBBBBBBP+2EGQAWPXBBBJBBBJBBBJBBBJGMP9OP9RP/kEGWAWP/mEAOAOP/mEARAQARAMP9OP9RP/kEGOAOP/mEP/kEP/kEP/jEP/nEGRP/mEPXBBN0BBN0BBN0BBN0GQP/kECZP+rEAWARP/mEAQP/kEPXffBBffBBffBBffBBP9OP9QGWAOARP/mEAQP/kEPXffBBffBBffBBffBBP9OGOPMWdkyQK8aeXM35pS8e8fP9QPKLZAIAdAKP9OAWAOPMBEZhDIoaLVcxORqlP9QPKLBKALAIAD/8QBBKK/4WLLUE97EUV978jJJJJBC8w9rHIDNAEC98gGLtMBCBHVABHOINAIAOPBBBGRAOCZFGWPBBBGdPMLVORXMpScxql358e8fGQCZP+sEGKCLP+rEPKLBAOPXBBJzBBJzBBJzBBJzPX/zL81z/zL81z/zL81z/zL81zAKPXIBBBIBBBIBBBIBBBP9QP/6EP/nEGKARAdPMBEDIWdQKZhoaky8aeGRCZP+rECZP+sEP/6EP/mEGdAdP/mEAKARCZP+sEP/6EP/mEGXAXP/mEAKAQCZP+rECZP+sEP/6EP/mEGQAQP/mEP/kEP/kEP/lEPXBBBBBBBBBBBBBBBBP+4EP/jEPXB/+fsB/+fsB/+fsB/+fsGKP/mEPXBBN0BBN0BBN0BBN0GRP/kEPXffBBffBBffBBffBBGMP9OAXAKP/mEARP/kECZP+rEP9QGXAQAKP/mEARP/kECZP+rEAdAKP/mEARP/kEAMP9OP9QGKPMBEZhDIoaLVcxORqlGRP5BAIPBLBPeB+t+J83IBAOCWFARP5EAIPBLBPeE+t+J83IBAWAXAKPMWdkyQK8aeXM35pS8e8fGKP5BAIPBLBPeD+t+J83IBAOCkFAKP5EAIPBLBPeI+t+J83IBAOCAFHOAVCLFGVAL6MBKKDNALAE9PMBAIAECIgGVCITGOFCBCAAO9r/8KBAIABALCITFGWAO/8QBBDNAVtMBAIAIPBLBGRAIPBLZGdPMLVORXMpScxql358e8fGQCZP+sEGKCLP+rEPKLAAIPXBBJzBBJzBBJzBBJzPX/zL81z/zL81z/zL81z/zL81zAKPXIBBBIBBBIBBBIBBBP9QP/6EP/nEGKARAdPMBEDIWdQKZhoaky8aeGRCZP+rECZP+sEP/6EP/mEGdAdP/mEAKARCZP+sEP/6EP/mEGXAXP/mEAKAQCZP+rECZP+sEP/6EP/mEGQAQP/mEP/kEP/kEP/lEPXBBBBBBBBBBBBBBBBP+4EP/jEPXB/+fsB/+fsB/+fsB/+fsGKP/mEPXBBN0BBN0BBN0BBN0GRP/kEPXffBBffBBffBBffBBGMP9OAXAKP/mEARP/kECZP+rEP9QGXAQAKP/mEARP/kECZP+rEAdAKP/mEARP/kEAMP9OP9QGKPMBEZhDIoaLVcxORqlGRP5BAIPBLAPeB+t+J83IBAIARP5EAIPBLAPeE+t+J83IWAIAXAKPMWdkyQK8aeXM35pS8e8fGKP5BAIPBLAPeD+t+J83IZAIAKP5EAIPBLAPeI+t+J83IkKAWAIAO/8QBBKK+pDDIUE978jJJJJBC/AB9rHIDNADCD4AE2GLC98gGVtMBCBHDABHEINAEAEPBBBGOCWP+rECWP+sEP/6EAOCEP+sEPXBBJzBBJzBBJzBBJzP+uEPXBBJfBBJfBBJfBBJfP9OP/mEPKBBAECZFHEADCLFGDAV6MBKKDNAVAL9PMBAIALCIgGDCDTGEvCBC/ABAE9r/8KBAIABAVCDTFGVAE/8QBBDNADtMBAIAIPBLBGOCWP+rECWP+sEP/6EAOCEP+sEPXBBJzBBJzBBJzBBJzP+uEPXBBJfBBJfBBJfBBJfP9OP/mEPKLBKAVAIAE/8QBBKK9TEIUCBCBYDJ1JJBGEABCIFC98gFGBbDJ1JJBDNDNABzBCZTGD9NMBCUHIABAD9rCffIFCZ4NBCUsMEKAEHIKAIKKKEBCJWKLZ9tBB",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=r;WebAssembly.validate(t)&&(n=e);var s,a=WebAssembly.instantiate(o(n),{}).then(function(u){s=u.instance,s.exports.__wasm_call_ctors()});function o(u){for(var d=new Uint8Array(u.length),p=0;p<u.length;++p){var m=u.charCodeAt(p);d[p]=m>96?m-71:m>64?m-65:m>47?m+4:m>46?63:62}for(var g=0,p=0;p<u.length;++p)d[g++]=d[p]<60?i[d[p]]:(d[p]-60)*64+d[++p];return d.buffer.slice(0,g)}function l(u,d,p,m,g,f){var x=s.exports.sbrk,v=p+3&-4,_=x(v*m),M=x(g.length),E=new Uint8Array(s.exports.memory.buffer);E.set(g,M);var S=u(_,p,m,M,g.length);if(S==0&&f&&f(_,v,m),d.set(E.subarray(_,_+p*m)),x(_-x(0)),S!=0)throw new Error("Malformed buffer data: "+S)}var c={0:"",1:"meshopt_decodeFilterOct",2:"meshopt_decodeFilterQuat",3:"meshopt_decodeFilterExp",NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={0:"meshopt_decodeVertexBuffer",1:"meshopt_decodeIndexBuffer",2:"meshopt_decodeIndexSequence",ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"};return{ready:a,supported:!0,decodeVertexBuffer:function(u,d,p,m,g){l(s.exports.meshopt_decodeVertexBuffer,u,d,p,m,s.exports[c[g]])},decodeIndexBuffer:function(u,d,p,m){l(s.exports.meshopt_decodeIndexBuffer,u,d,p,m)},decodeIndexSequence:function(u,d,p,m){l(s.exports.meshopt_decodeIndexSequence,u,d,p,m)},decodeGltfBuffer:function(u,d,p,m,g,f){l(s.exports[h[g]],u,d,p,m,s.exports[c[f]])}}})()});var Yu={};gp(Yu,{prepareLayout:()=>jf});function Ju(r){let e=new DataView(r).getUint32(0,!0),t=JSON.parse(new TextDecoder().decode(new Uint8Array(r,4,e))),i=4+e;function n([s,a,o,l,c,h,u]){let d=new Uint8Array(r,i+s,a),p=new globalThis[l](o*c),m=new Uint8Array(p.buffer),g=p.BYTES_PER_ELEMENT*c;return u===1?Bi.decodeVertexBuffer(m,o,g,d):u===2?Bi.decodeIndexSequence(m,o,g,d):m.set(d),{array:p,size:c,normalized:!!h}}return{layout:t,unpack:n}}function kf(r,e,t){let i=t(e.mask).array;for(let[n,s]of Object.entries(e.a)){let a=r.a[n],o=t(s).array,l=a.array,c=a.size;if(!o.length)continue;if(!l.length){a.array=o;continue}let h=new l.constructor(l.length+o.length),u=0,d=0;for(let p=0,m=0;m<h.length;p++)if(i[p>>3]&1<<(p&7))for(let g=0;g<c;g++)h[m++]=l[u++];else for(let g=0;g<c;g++)h[m++]=o[d++];if(u!==l.length||d!==o.length)throw Error("Street vertex mask does not match");a.array=h}r.i=t(e.i)}function Wf(r,e){let{layout:t,unpack:i}=Ju(r),n=e&&Ju(e);if(n&&n.layout.geometry.length!==t.geometry.length)throw Error("Street layout mismatch");let s=t.geometry.map((l,c)=>{let h={a:Object.fromEntries(Object.entries(l.a).map(([d,p])=>[d,i(p)])),i:i(l.i),s:l.s},u=n?.layout.geometry[c];return u&&kf(h,u,n.unpack),h}),a=[],o=new Map;for(let l of t.nodes)l.parts?(l.g=a.length,a.push(Xf(l.parts,s,l.s)),delete l.parts):(o.has(l.g)||(o.set(l.g,a.length),a.push(s[l.g])),l.g=o.get(l.g)),l.instances&&(l.instances=i(l.instances));return{...t,geometry:a}}function Xf(r,e,t){let i=0,n=0;for(let[c]of r)i+=e[c].a.position.array.length/3,n+=e[c].i.array.length;let s={};for(let[c,{size:h}]of Object.entries(e[r[0][0]].a))s[c]={array:new Float32Array(i*h),size:h,normalized:!1};let a=i>65535?new Uint32Array(n):new Uint16Array(n),o=0,l=0;for(let[c,h]of r){let u=e[c],{position:d,normal:p,uv:m,tangent:g}=u.a,f=d.array,x=p.array,v=m.array,_=g?.array,M=d.normalized?-1:-1/0,E=d.normalized?32767:1,S=p.normalized?127:1,b=m.normalized?65535:1,[B,L,z,,Z,U,q,,k,le,xe,,Q,Y,oe]=h,F=U*xe-q*le,W=q*k-Z*xe,ce=Z*le-U*k,A=le*z-xe*L,w=xe*B-k*z,N=k*L-le*B,K=L*q-z*U,P=z*Z-B*q,j=B*U-L*Z,I=B*F+L*W+z*ce<0?-1:1;for(let V=0;V<f.length/3;V++){let re=V*3,ae=(o+V)*3,T=Math.max(M,f[re]/E),X=Math.max(M,f[re+1]/E),H=Math.max(M,f[re+2]/E);s.position.array[ae]=B*T+Z*X+k*H+Q,s.position.array[ae+1]=L*T+U*X+le*H+Y,s.position.array[ae+2]=z*T+q*X+xe*H+oe;let J=Math.max(-1,x[re]/S),ue=Math.max(-1,x[re+1]/S),$=Math.max(-1,x[re+2]/S),de=F*J+A*ue+K*$,ve=W*J+w*ue+P*$,Me=ce*J+N*ue+j*$,ge=I/(Math.sqrt(de*de+ve*ve+Me*Me)||1);if(s.normal.array[ae]=de*ge,s.normal.array[ae+1]=ve*ge,s.normal.array[ae+2]=Me*ge,s.uv.array[(o+V)*2]=v[V*2]/b,s.uv.array[(o+V)*2+1]=v[V*2+1]/b,_){let _e=V*4,ye=(o+V)*4,Ae=Math.max(-1,_[_e]/127),Ee=Math.max(-1,_[_e+1]/127),Be=Math.max(-1,_[_e+2]/127),be=B*Ae+Z*Ee+k*Be,ke=L*Ae+U*Ee+le*Be,Je=z*Ae+q*Ee+xe*Be,qe=1/(Math.sqrt(be*be+ke*ke+Je*Je)||1);s.tangent.array[ye]=be*qe,s.tangent.array[ye+1]=ke*qe,s.tangent.array[ye+2]=Je*qe,s.tangent.array[ye+3]=Math.max(-1,_[_e+3]/127)*I}}let D=u.i.array;for(let V=0;V<D.length;V+=3)a[l++]=o+D[V],a[l++]=o+D[V+(I<0?2:1)],a[l++]=o+D[V+(I<0?1:2)];o+=f.length/3}return{a:s,i:{array:a,size:1,normalized:!1},s:t}}async function jf({data:r}){await Bi.ready;let e=r.entry||r,[t,i]=await Promise.all([Es(e),r.tail&&Es(r.tail)]),n=Wf(t,i),s=[];for(let a of n.geometry)for(let o of[a.i,...Object.values(a.a)])s.push(o.array.buffer);for(let a of n.nodes)a.instances&&s.push(a.instances.array.buffer);return n.continuation&&!i?(n.entryPacket=e,s.push(e)):delete n.continuation,[n,s]}var Zu=fo(()=>{lc();Ts()});/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var _u=1,Ql=2,zi=3,ai=0,Lt=1,Vn=2;var xu=2;var yu=5,Cn=100;var Au=200,$l=201;var ns=204,el=205;var Mu=1;var Su=0,vp=1,_p=2,ln=0,xp=1,yp=2,Ap=3,ec=4,Mp=5,Sp=6,Nc="attached",Ep="detached",Eu=300,mr=301,fr=302,tl=303,il=304,Lr=306,Xi=1e3,xi=1001,rs=1002,xt=1003,fa=1004;var Zr=1005;var Gt=1006,tc=1007;var In=1008;var Zt=1009;var ic=1012,Tu=1013,Ti=1014,Wi=1015,hn=1016,bu=1017,wu=1018,Bn=1020;var Yt=1023;var Pn=1026,gr=1027;var Cu=1029;var Ru=1031,Bu=1033,go=33776,vo=33777,_o=33778,xo=33779,Uc=35840,Fc=35841,Hc=35842,Gc=35843,Pu=36196,Vc=37492,zc=37496,kc=37808,Wc=37809,Xc=37810,jc=37811,qc=37812,Kc=37813,Jc=37814,Yc=37815,Zc=37816,Qc=37817,$c=37818,eh=37819,th=37820,ih=37821,yo=36492,nh=36494,rh=36495;var sh=36284,ah=36285,oh=36286,Lu=2200;var vr=2300,Dn=2301,Ao=2302,lr=2400,cr=2401,ga=2402,Tp=2500,Ja=2501,Iu=0,Ya=1,Ms=2,Du=3e3,Ln=3001;var Ou=3201,Nu=0;var Si="",ct="srgb",Mt="srgb-linear",nc="display-p3",Za="display-p3-linear",va="linear",ft="srgb",_a="rec709",xa="p3";var Xn=7680;var nl=35044,Qa=35048;var lh="300 es",rl=1035,_r=2e3,ya=2001,ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let i=t.slice(0);for(let n=0,s=i.length;n<s;n++)i[n].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ch=1234567,ur=Math.PI/180,xr=180/Math.PI;function ri(){let r=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Ft[255&r]+Ft[r>>8&255]+Ft[r>>16&255]+Ft[r>>24&255]+"-"+Ft[255&e]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[63&t|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[255&i]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]).toLowerCase()}function Tt(r,e,t){return Math.max(e,Math.min(t,r))}function sl(r,e){return(r%e+e)%e}function Qr(r,e,t){return(1-t)*r+t*e}function al(r){return(r&r-1)==0&&r!==0}function Aa(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Ei(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function lt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(4294967295*r);case Uint16Array:return Math.round(65535*r);case Uint8Array:return Math.round(255*r);case Int32Array:return Math.round(2147483647*r);case Int16Array:return Math.round(32767*r);case Int8Array:return Math.round(127*r);default:throw new Error("Invalid component type.")}}var Le={DEG2RAD:ur,RAD2DEG:xr,generateUUID:ri,clamp:Tt,euclideanModulo:sl,mapLinear:function(r,e,t,i,n){return i+(r-e)*(n-i)/(t-e)},inverseLerp:function(r,e,t){return r!==e?(t-r)/(e-r):0},lerp:Qr,damp:function(r,e,t,i){return Qr(r,e,1-Math.exp(-t*i))},pingpong:function(r,e=1){return e-Math.abs(sl(r,2*e)-e)},smoothstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*(3-2*r)},smootherstep:function(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e))*r*r*(r*(6*r-15)+10)},randInt:function(r,e){return r+Math.floor(Math.random()*(e-r+1))},randFloat:function(r,e){return r+Math.random()*(e-r)},randFloatSpread:function(r){return r*(.5-Math.random())},seededRandom:function(r){r!==void 0&&(ch=r);let e=ch+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(r){return r*ur},radToDeg:function(r){return r*xr},isPowerOfTwo:al,ceilPowerOfTwo:function(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))},floorPowerOfTwo:Aa,setQuaternionFromProperEuler:function(r,e,t,i,n){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(n){case"XYX":r.set(o*h,l*u,l*d,o*c);break;case"YZY":r.set(l*d,o*h,l*u,o*c);break;case"ZXZ":r.set(l*u,l*d,o*h,o*c);break;case"XZX":r.set(o*h,l*m,l*p,o*c);break;case"YXY":r.set(l*p,o*h,l*m,o*c);break;case"ZYZ":r.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:lt,denormalize:Ei},fe=class r{constructor(e=0,t=0){r.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*n+e.x,this.y=s*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class r{constructor(e,t,i,n,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c)}set(e,t,i,n,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],g=n[0],f=n[3],x=n[6],v=n[1],_=n[4],M=n[7],E=n[2],S=n[5],b=n[8];return s[0]=a*g+o*v+l*E,s[3]=a*f+o*_+l*S,s[6]=a*x+o*M+l*b,s[1]=c*g+h*v+u*E,s[4]=c*f+h*_+u*S,s[7]=c*x+h*M+u*b,s[2]=d*g+p*v+m*E,s[5]=d*f+p*_+m*S,s[8]=d*x+p*M+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+n*s*c-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,p=c*s-a*l,m=t*u+i*d+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(n*c-h*i)*g,e[2]=(o*i-n*a)*g,e[3]=d*g,e[4]=(h*t-n*l)*g,e[5]=(n*s-o*t)*g,e[6]=p*g,e[7]=(i*l-c*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-n*c,n*l,-n*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mo.makeScale(e,t)),this}rotate(e){return this.premultiply(Mo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mo=new Ie;function Uu(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function ss(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function bp(){let r=ss("canvas");return r.style.display="block",r}var hh={};function $r(r){r in hh||(hh[r]=!0,console.warn(r))}var uh=new Ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dh=new Ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Os={[Mt]:{transfer:va,primaries:_a,toReference:r=>r,fromReference:r=>r},[ct]:{transfer:ft,primaries:_a,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Za]:{transfer:va,primaries:xa,toReference:r=>r.applyMatrix3(dh),fromReference:r=>r.applyMatrix3(uh)},[nc]:{transfer:ft,primaries:xa,toReference:r=>r.convertSRGBToLinear().applyMatrix3(dh),fromReference:r=>r.applyMatrix3(uh).convertLinearToSRGB()}},wp=new Set([Mt,Za]),st={enabled:!0,_workingColorSpace:Mt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!wp.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,e,t){if(this.enabled===!1||e===t||!e||!t)return r;let i=Os[e].toReference;return(0,Os[t].fromReference)(i(r))},fromWorkingColorSpace:function(r,e){return this.convert(r,this._workingColorSpace,e)},toWorkingColorSpace:function(r,e){return this.convert(r,e,this._workingColorSpace)},getPrimaries:function(r){return Os[r].primaries},getTransfer:function(r){return r===Si?va:Os[r].transfer}};function dr(r){return r<.04045?.0773993808*r:Math.pow(.9478672986*r+.0521327014,2.4)}function So(r){return r<.0031308?12.92*r:1.055*Math.pow(r,.41666)-.055}var jn,Ma=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{jn===void 0&&(jn=ss("canvas")),jn.width=e.width,jn.height=e.height;let i=jn.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=jn}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let a=0;a<s.length;a++)s[a]=255*dr(s[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*dr(t[i]/255)):t[i]=dr(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cp=0,Sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ri(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?s.push(Eo(n[a].image)):s.push(Eo(n[a]))}else s=Eo(n);i.url=s}return t||(e.images[this.uuid]=i),i}};function Eo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Ma.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rp=0,vt=class r extends ji{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=1001,n=1001,s=1006,a=1008,o=1023,l=1009,c=r.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ri(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:($r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ln?ct:Si),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xi:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case rs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Xi:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case rs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return $r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ct?Ln:Du}set encoding(e){$r("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Ln?ct:Si}};vt.DEFAULT_IMAGE=null,vt.DEFAULT_MAPPING=Eu,vt.DEFAULT_ANISOTROPY=1;var et=class r{constructor(e=0,t=0,i=0,n=1){r.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],g=l[2],f=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,M=(p+1)/2,E=(x+1)/2,S=(h+d)/4,b=(u+g)/4,B=(m+f)/4;return _>M&&_>E?_<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(_),n=S/i,s=b/i):M>E?M<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(M),i=S/n,s=B/n):E<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(E),i=b/s,n=B/s),this.set(i,n,s,t),this}let v=Math.sqrt((f-m)*(f-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(u-g)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+x-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let n={width:e,height:t,depth:1};i.encoding!==void 0&&($r("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Ln?ct:Si),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new vt(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){this.width===e&&this.height===t&&this.depth===i||(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Sa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends ol{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ea=class extends vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=xt,this.minFilter=xt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ll=class extends vt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=xt,this.minFilter=xt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Re=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=s[a+0],p=s[a+1],m=s[a+2],g=s[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=g);if(u!==g||l!==d||c!==p||h!==m){let f=1-o,x=l*d+c*p+h*m+u*g,v=x>=0?1:-1,_=1-x*x;if(_>Number.EPSILON){let E=Math.sqrt(_),S=Math.atan2(E,x*v);f=Math.sin(f*S)/E,o=Math.sin(o*S)/E}let M=o*v;if(l=l*f+d*M,c=c*f+p*M,h=h*f+m*M,u=u*f+g*M,f===1-o){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,s,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=s[a],d=s[a+1],p=s[a+2],m=s[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(s/2),d=l(i/2),p=l(n/2),m=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+n*c-s*l,this._y=n*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),n=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(t*Math.cos(n),i*Math.sin(s),i*Math.cos(s),t*Math.sin(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},y=class r{constructor(e=0,t=0,i=0){r.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*n-o*i),h=2*(o*t-s*n),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=n+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-s*o,this.y=s*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return To.copy(this).projectOnVector(e),this.sub(To)}reflect(e){return this.sub(To.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},To=new y,ph=new Re,St=class{constructor(e=new y(1/0,1/0,1/0),t=new y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(s,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ns.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ns.copy(i.boundingBox)),Ns.applyMatrix4(e.matrixWorld),this.union(Ns)}let n=e.children;for(let s=0,a=n.length;s<a;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Us.subVectors(this.max,kr),qn.subVectors(e.a,kr),Kn.subVectors(e.b,kr),Jn.subVectors(e.c,kr),$i.subVectors(Kn,qn),en.subVectors(Jn,Kn),Sn.subVectors(qn,Jn);let t=[0,-$i.z,$i.y,0,-en.z,en.y,0,-Sn.z,Sn.y,$i.z,0,-$i.x,en.z,0,-en.x,Sn.z,0,-Sn.x,-$i.y,$i.x,0,-en.y,en.x,0,-Sn.y,Sn.x,0];return!!bo(t,qn,Kn,Jn,Us)&&(t=[1,0,0,0,1,0,0,0,1],!!bo(t,qn,Kn,Jn,Us)&&(Fs.crossVectors($i,en),t=[Fs.x,Fs.y,Fs.z],bo(t,qn,Kn,Jn,Us)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(fi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new y,new y,new y,new y,new y,new y,new y,new y],fi=new y,Ns=new St,qn=new y,Kn=new y,Jn=new y,$i=new y,en=new y,Sn=new y,kr=new y,Us=new y,Fs=new y,En=new y;function bo(r,e,t,i,n){for(let s=0,a=r.length-3;s<=a;s+=3){En.fromArray(r,s);let o=n.x*Math.abs(En.x)+n.y*Math.abs(En.y)+n.z*Math.abs(En.z),l=e.dot(En),c=t.dot(En),h=i.dot(En);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Bp=new St,Wr=new y,wo=new y,zt=class{constructor(e=new y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Bp.setFromPoints(e).getCenter(i);let n=0;for(let s=0,a=e.length;s<a;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(Wr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(wo)),this.expandByPoint(Wr.copy(e.center).sub(wo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new y,Co=new y,Hs=new y,tn=new y,Ro=new y,Gs=new y,Bo=new y,yr=class{constructor(e=new y,t=new y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Co.copy(e).add(t).multiplyScalar(.5),Hs.copy(t).sub(e).normalize(),tn.copy(this.origin).sub(Co);let s=.5*e.distanceTo(t),a=-this.direction.dot(Hs),o=tn.dot(this.direction),l=-tn.dot(Hs),c=tn.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=s*h,u>=0)if(d>=-m)if(d<=m){let g=1/h;u*=g,d*=g,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Co).addScaledVector(Hs,d),p}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let i=Ui.dot(this.direction),n=Ui.dot(Ui)-i*i,s=e.radius*e.radius;if(n>s)return null;let a=Math.sqrt(s-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,n=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,n=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>n?null:((s>i||isNaN(i))&&(i=s),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,i,n,s){Ro.subVectors(t,e),Gs.subVectors(i,e),Bo.crossVectors(Ro,Gs);let a,o=this.direction.dot(Bo);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}tn.subVectors(this.origin,e);let l=a*this.direction.dot(Gs.crossVectors(tn,Gs));if(l<0)return null;let c=a*this.direction.dot(Ro.cross(tn));if(c<0||l+c>o)return null;let h=-a*tn.dot(Bo);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class r{constructor(e,t,i,n,s,a,o,l,c,h,u,d,p,m,g,f){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,a,o,l,c,h,u,d,p,m,g,f)}set(e,t,i,n,s,a,o,l,c,h,u,d,p,m,g,f){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=n,x[1]=s,x[5]=a,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=d,x[3]=p,x[7]=m,x[11]=g,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Yn.setFromMatrixColumn(e,0).length(),s=1/Yn.setFromMatrixColumn(e,1).length(),a=1/Yn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-g*c,t[9]=-o*l,t[2]=g-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,g=c*u;t[0]=d+g*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=g+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,g=c*u;t[0]=d-g*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=g-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,g=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=g-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-g*u}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,g=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pp,e,Lp)}lookAt(e,t,i){let n=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),nn.crossVectors(i,Kt),nn.lengthSq()===0&&(Math.abs(i.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),nn.crossVectors(i,Kt)),nn.normalize(),Vs.crossVectors(Kt,nn),n[0]=nn.x,n[4]=Vs.x,n[8]=Kt.x,n[1]=nn.y,n[5]=Vs.y,n[9]=Kt.y,n[2]=nn.z,n[6]=Vs.z,n[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],g=i[6],f=i[10],x=i[14],v=i[3],_=i[7],M=i[11],E=i[15],S=n[0],b=n[4],B=n[8],L=n[12],z=n[1],Z=n[5],U=n[9],q=n[13],k=n[2],le=n[6],xe=n[10],Q=n[14],Y=n[3],oe=n[7],F=n[11],W=n[15];return s[0]=a*S+o*z+l*k+c*Y,s[4]=a*b+o*Z+l*le+c*oe,s[8]=a*B+o*U+l*xe+c*F,s[12]=a*L+o*q+l*Q+c*W,s[1]=h*S+u*z+d*k+p*Y,s[5]=h*b+u*Z+d*le+p*oe,s[9]=h*B+u*U+d*xe+p*F,s[13]=h*L+u*q+d*Q+p*W,s[2]=m*S+g*z+f*k+x*Y,s[6]=m*b+g*Z+f*le+x*oe,s[10]=m*B+g*U+f*xe+x*F,s[14]=m*L+g*q+f*Q+x*W,s[3]=v*S+_*z+M*k+E*Y,s[7]=v*b+_*Z+M*le+E*oe,s[11]=v*B+_*U+M*xe+E*F,s[15]=v*L+_*q+M*Q+E*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+s*l*u-n*c*u-s*o*d+i*c*d+n*o*p-i*l*p)+e[7]*(+t*l*p-t*c*d+s*a*d-n*a*p+n*c*h-s*l*h)+e[11]*(+t*c*u-t*o*p-s*a*u+i*a*p+s*o*h-i*c*h)+e[15]*(-n*o*h-t*l*u+t*o*d+n*a*u-i*a*d+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],g=e[13],f=e[14],x=e[15],v=u*f*c-g*d*c+g*l*p-o*f*p-u*l*x+o*d*x,_=m*d*c-h*f*c-m*l*p+a*f*p+h*l*x-a*d*x,M=h*g*c-m*u*c+m*o*p-a*g*p-h*o*x+a*u*x,E=m*u*l-h*g*l-m*o*d+a*g*d+h*o*f-a*u*f,S=t*v+i*_+n*M+s*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/S;return e[0]=v*b,e[1]=(g*d*s-u*f*s-g*n*p+i*f*p+u*n*x-i*d*x)*b,e[2]=(o*f*s-g*l*s+g*n*c-i*f*c-o*n*x+i*l*x)*b,e[3]=(u*l*s-o*d*s-u*n*c+i*d*c+o*n*p-i*l*p)*b,e[4]=_*b,e[5]=(h*f*s-m*d*s+m*n*p-t*f*p-h*n*x+t*d*x)*b,e[6]=(m*l*s-a*f*s-m*n*c+t*f*c+a*n*x-t*l*x)*b,e[7]=(a*d*s-h*l*s+h*n*c-t*d*c-a*n*p+t*l*p)*b,e[8]=M*b,e[9]=(m*u*s-h*g*s-m*i*p+t*g*p+h*i*x-t*u*x)*b,e[10]=(a*g*s-m*o*s+m*i*c-t*g*c-a*i*x+t*o*x)*b,e[11]=(h*o*s-a*u*s-h*i*c+t*u*c+a*i*p-t*o*p)*b,e[12]=E*b,e[13]=(h*g*n-m*u*n+m*i*d-t*g*d-h*i*f+t*u*f)*b,e[14]=(m*o*n-a*g*n-m*i*l+t*g*l+a*i*f-t*o*f)*b,e[15]=(a*u*n-h*o*n+h*i*l-t*u*l-a*i*d+t*o*d)*b,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,a){return this.set(1,i,s,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,p=s*h,m=s*u,g=a*h,f=a*u,x=o*u,v=l*c,_=l*h,M=l*u,E=i.x,S=i.y,b=i.z;return n[0]=(1-(g+x))*E,n[1]=(p+M)*E,n[2]=(m-_)*E,n[3]=0,n[4]=(p-M)*S,n[5]=(1-(d+x))*S,n[6]=(f+v)*S,n[7]=0,n[8]=(m+_)*b,n[9]=(f-v)*b,n[10]=(1-(d+g))*b,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,s=Yn.set(n[0],n[1],n[2]).length(),a=Yn.set(n[4],n[5],n[6]).length(),o=Yn.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),e.x=n[12],e.y=n[13],e.z=n[14],gi.copy(this);let l=1/s,c=1/a,h=1/o;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=c,gi.elements[5]*=c,gi.elements[6]*=c,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,t.setFromRotationMatrix(gi),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,n,s,a,o=2e3){let l=this.elements,c=2*s/(t-e),h=2*s/(i-n),u=(t+e)/(t-e),d=(i+n)/(i-n),p,m;if(o===_r)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else{if(o!==ya)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-s),m=-a*s/(a-s)}return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,s,a,o=2e3){let l=this.elements,c=1/(t-e),h=1/(i-n),u=1/(a-s),d=(t+e)*c,p=(i+n)*h,m,g;if(o===_r)m=(a+s)*u,g=-2*u;else{if(o!==ya)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=s*u,g=-1*u}return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Yn=new y,gi=new Ce,Pp=new y(0,0,0),Lp=new y(1,1,1),nn=new y,Vs=new y,Kt=new y,mh=new Ce,fh=new Re,yi=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fh.setFromEuler(this),this.setFromQuaternion(fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},Ip=0,gh=new y,Zn=new Re,Fi=new Ce,zs=new y,Xr=new y,Dp=new y,Op=new Re,vh=new y(1,0,0),_h=new y(0,1,0),xh=new y(0,0,1),Np={type:"added"},Up={type:"removed"},ht=class r extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new y,t=new yi,i=new Re,n=new y(1,1,1);t._onChange((function(){i.setFromEuler(t,!1)})),i._onChange((function(){t.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Ie}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zn.setFromAxisAngle(e,t),this.quaternion.multiply(Zn),this}rotateOnWorldAxis(e,t){return Zn.setFromAxisAngle(e,t),this.quaternion.premultiply(Zn),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(_h,e)}rotateZ(e){return this.rotateOnAxis(xh,e)}translateOnAxis(e,t){return gh.copy(e).applyQuaternion(this.quaternion),this.position.add(gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(_h,e)}translateZ(e){return this.translateOnAxis(xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zs.copy(e):zs.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Xr,zs,this.up):Fi.lookAt(zs,Xr,this.up),this.quaternion.setFromRotationMatrix(Fi),n&&(Fi.extractRotation(n.matrixWorld),Zn.setFromRotationMatrix(Fi),this.quaternion.premultiply(Zn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Np)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Up)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,a=n.length;s<a;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Op,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++){let s=t[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let n=this.children;for(let s=0,a=n.length;s<a;s++){let o=n[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),n.maxGeometryCount=this._maxGeometryCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));n.material=o}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};ht.DEFAULT_UP=new y(0,1,0),ht.DEFAULT_MATRIX_AUTO_UPDATE=!0,ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new y,Hi=new y,Po=new y,Gi=new y,Qn=new y,$n=new y,yh=new y,Lo=new y,Io=new y,Do=new y,ks=!1,Rn=class r{constructor(e=new y,t=new y,i=new y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),vi.subVectors(e,t),n.cross(vi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){vi.subVectors(n,t),Hi.subVectors(i,t),Po.subVectors(e,t);let a=vi.dot(vi),o=vi.dot(Hi),l=vi.dot(Po),c=Hi.dot(Hi),h=Hi.dot(Po),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Gi)!==null&&Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getUV(e,t,i,n,s,a,o,l){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),this.getInterpolation(e,t,i,n,s,a,o,l)}static getInterpolation(e,t,i,n,s,a,o,l){return this.getBarycoord(e,t,i,n,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static isFrontFacing(e,t,i,n){return vi.subVectors(i,t),Hi.subVectors(e,t),vi.cross(Hi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),.5*vi.cross(Hi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,n,s){return ks===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ks=!0),r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,a,o;Qn.subVectors(n,i),$n.subVectors(s,i),Lo.subVectors(e,i);let l=Qn.dot(Lo),c=$n.dot(Lo);if(l<=0&&c<=0)return t.copy(i);Io.subVectors(e,n);let h=Qn.dot(Io),u=$n.dot(Io);if(h>=0&&u<=h)return t.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Qn,a);Do.subVectors(e,s);let p=Qn.dot(Do),m=$n.dot(Do);if(m>=0&&p<=m)return t.copy(s);let g=p*c-l*m;if(g<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector($n,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return yh.subVectors(s,n),o=(u-h)/(u-h+(p-m)),t.copy(n).addScaledVector(yh,o);let x=1/(f+g+d);return a=g*x,o=d*x,t.copy(i).addScaledVector(Qn,a).addScaledVector($n,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rn={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Oo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+6*(e-r)*t:t<.5?e:t<2/3?r+6*(e-r)*(2/3-t):r}var we=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,n=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,n),this}setHSL(e,t,i,n=st.workingColorSpace){if(e=sl(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Oo(a,s,e+1/3),this.g=Oo(a,s,e),this.b=Oo(a,s,e-1/3)}return st.toWorkingColorSpace(this,n),this}setStyle(e,t=ct){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ct){let i=Fu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ct){return st.fromWorkingColorSpace(Ht.copy(this),e),65536*Math.round(Tt(255*Ht.r,0,255))+256*Math.round(Tt(255*Ht.g,0,255))+Math.round(Tt(255*Ht.b,0,255))}getHexString(e=ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Ht.copy(this),t);let i=Ht.r,n=Ht.g,s=Ht.b,a=Math.max(i,n,s),o=Math.min(i,n,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-s)/u+(n<s?6:0);break;case n:l=(s-i)/u+2;break;case s:l=(i-n)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=ct){st.fromWorkingColorSpace(Ht.copy(this),e);let t=Ht.r,i=Ht.g,n=Ht.b;return e!==ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(rn),this.setHSL(rn.h+e,rn.s+t,rn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rn),e.getHSL(Ws);let i=Qr(rn.h,Ws.h,t),n=Qr(rn.s,Ws.s,t),s=Qr(rn.l,Ws.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new we;we.NAMES=Fu;var Fp=0,$t=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=1,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ns,this.blendDst=el,this.blendEquation=Cn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xn,this.stencilZFail=Xn,this.stencilZPass=Xn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function n(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==ai&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ns&&(i.blendSrc=this.blendSrc),this.blendDst!==el&&(i.blendDst=this.blendDst),this.blendEquation!==Cn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let s=n(e.textures),a=n(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ei=class extends $t{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ki=Hp();function Hp(){let r=new ArrayBuffer(4),e=new Float32Array(r),t=new Uint32Array(r),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,n[l]=-c-1,n[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,n[l]=13,n[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(8388608&c)==0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:s,exponentTable:a,offsetTable:o}}function Gp(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=Tt(r,-65504,65504),ki.floatView[0]=r;let e=ki.uint32View[0],t=e>>23&511;return ki.baseTable[t]+((8388607&e)>>ki.shiftTable[t])}function Vp(r){let e=r>>10;return ki.uint32View[0]=ki.mantissaTable[ki.offsetTable[e]+(1023&r)]+ki.exponentTable[e],ki.floatView[0]}var rc={toHalfFloat:Gp,fromHalfFloat:Vp},Et=new y,Xs=new fe,je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xs.fromBufferAttribute(this,t),Xs.applyMatrix3(e),this.setXY(t,Xs.x,Xs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ei(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=lt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ei(t,this.array)),t}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ei(t,this.array)),t}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ei(t,this.array)),t}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ei(t,this.array)),t}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),n=lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nl&&(e.usage=this.usage),e}};var ba=class extends je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wa=class extends je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Fe=class extends je{constructor(e,t,i){super(new Float32Array(e),t,i)}};var zp=0,ni=new Ce,No=new ht,er=new y,Jt=new St,jr=new St,Pt=new y,Ze=class r extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?wa:ba)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ie().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,i){return ni.makeTranslation(e,t,i),this.applyMatrix4(ni),this}scale(e,t,i){return ni.makeScale(e,t,i),this.applyMatrix4(ni),this}lookAt(e){return No.lookAt(e),No.updateMatrix(),this.applyMatrix4(No.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=[];for(let i=0,n=e.length;i<n;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Fe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new St);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new y(-1/0,-1/0,-1/0),new y(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];Jt.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new y,1/0);if(e){let i=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(Jt.min,jr.min),Jt.expandByPoint(Pt),Pt.addVectors(Jt.max,jr.max),Jt.expandByPoint(Pt)):(Jt.expandByPoint(jr.min),Jt.expandByPoint(jr.max))}Jt.getCenter(i);let n=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(Pt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pt.fromBufferAttribute(o,c),l&&(er.fromBufferAttribute(e,c),Pt.add(er)),n=Math.max(n,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,n=t.position.array,s=t.normal.array,a=t.uv.array,o=n.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let z=0;z<o;z++)c[z]=new y,h[z]=new y;let u=new y,d=new y,p=new y,m=new fe,g=new fe,f=new fe,x=new y,v=new y;function _(z,Z,U){u.fromArray(n,3*z),d.fromArray(n,3*Z),p.fromArray(n,3*U),m.fromArray(a,2*z),g.fromArray(a,2*Z),f.fromArray(a,2*U),d.sub(u),p.sub(u),g.sub(m),f.sub(m);let q=1/(g.x*f.y-f.x*g.y);isFinite(q)&&(x.copy(d).multiplyScalar(f.y).addScaledVector(p,-g.y).multiplyScalar(q),v.copy(p).multiplyScalar(g.x).addScaledVector(d,-f.x).multiplyScalar(q),c[z].add(x),c[Z].add(x),c[U].add(x),h[z].add(v),h[Z].add(v),h[U].add(v))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let z=0,Z=M.length;z<Z;++z){let U=M[z],q=U.start;for(let k=q,le=q+U.count;k<le;k+=3)_(i[k+0],i[k+1],i[k+2])}let E=new y,S=new y,b=new y,B=new y;function L(z){b.fromArray(s,3*z),B.copy(b);let Z=c[z];E.copy(Z),E.sub(b.multiplyScalar(b.dot(Z))).normalize(),S.crossVectors(B,Z);let U=S.dot(h[z])<0?-1:1;l[4*z]=E.x,l[4*z+1]=E.y,l[4*z+2]=E.z,l[4*z+3]=U}for(let z=0,Z=M.length;z<Z;++z){let U=M[z],q=U.start;for(let k=q,le=q+U.count;k<le;k+=3)L(i[k+0]),L(i[k+1]),L(i[k+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new je(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new y,s=new y,a=new y,o=new y,l=new y,c=new y,h=new y,u=new y;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),g=e.getX(d+1),f=e.getX(d+2);n.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,f),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(n,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let g=0,f=l.length;g<f;g++){p=o.isInterleavedBufferAttribute?l[g]*o.data.stride+o.offset:l[g]*h;for(let x=0;x<h;x++)d[m++]=c[p++]}return new je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ah=new Ce,Tn=new yr,js=new zt,Mh=new y,tr=new y,ir=new y,nr=new y,Uo=new y,qs=new y,Ks=new fe,Js=new fe,Ys=new fe,Sh=new y,Eh=new y,Th=new y,Zs=new y,Qs=new y,tt=class extends ht{constructor(e=new Ze,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(s&&o){qs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Uo.fromBufferAttribute(u,e),a?qs.addScaledVector(Uo,h):qs.addScaledVector(Uo.sub(t),h))}t.add(qs)}return t}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(s),Tn.copy(e.ray).recast(e.near),js.containsPoint(Tn.origin)===!1&&(Tn.intersectSphere(js,Mh)===null||Tn.origin.distanceToSquared(Mh)>(e.far-e.near)**2))return;Ah.copy(s).invert(),Tn.copy(e.ray).applyMatrix4(Ah),i.boundingBox!==null&&Tn.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,Tn)}}_computeIntersections(e,t,i){let n,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let f=d[m],x=a[f.materialIndex];for(let v=Math.max(f.start,p.start),_=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<_;v+=3)n=$s(this,x,e,i,c,h,u,o.getX(v),o.getX(v+1),o.getX(v+2)),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);m<g;m+=3)n=$s(this,a,e,i,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),n&&(n.faceIndex=Math.floor(m/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let m=0,g=d.length;m<g;m++){let f=d[m],x=a[f.materialIndex];for(let v=Math.max(f.start,p.start),_=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));v<_;v+=3)n=$s(this,x,e,i,c,h,u,v,v+1,v+2),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=f.materialIndex,t.push(n))}else for(let m=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);m<g;m+=3)n=$s(this,a,e,i,c,h,u,m,m+1,m+2),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}};function $s(r,e,t,i,n,s,a,o,l,c){r.getVertexPosition(o,tr),r.getVertexPosition(l,ir),r.getVertexPosition(c,nr);let h=(function(u,d,p,m,g,f,x,v){let _;if(_=d.side===Lt?m.intersectTriangle(x,f,g,!0,v):m.intersectTriangle(g,f,x,d.side===ai,v),_===null)return null;Qs.copy(v),Qs.applyMatrix4(u.matrixWorld);let M=p.ray.origin.distanceTo(Qs);return M<p.near||M>p.far?null:{distance:M,point:Qs.clone(),object:u}})(r,e,t,i,tr,ir,nr,Zs);if(h){n&&(Ks.fromBufferAttribute(n,o),Js.fromBufferAttribute(n,l),Ys.fromBufferAttribute(n,c),h.uv=Rn.getInterpolation(Zs,tr,ir,nr,Ks,Js,Ys,new fe)),s&&(Ks.fromBufferAttribute(s,o),Js.fromBufferAttribute(s,l),Ys.fromBufferAttribute(s,c),h.uv1=Rn.getInterpolation(Zs,tr,ir,nr,Ks,Js,Ys,new fe),h.uv2=h.uv1),a&&(Sh.fromBufferAttribute(a,o),Eh.fromBufferAttribute(a,l),Th.fromBufferAttribute(a,c),h.normal=Rn.getInterpolation(Zs,tr,ir,nr,Sh,Eh,Th,new y),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new y,materialIndex:0};Rn.getNormal(tr,ir,nr,u.normal),h.face=u}return h}var Ar=class r extends Ze{constructor(e=1,t=1,i=1,n=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:a};let o=this;n=Math.floor(n),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function m(g,f,x,v,_,M,E,S,b,B,L){let z=M/b,Z=E/B,U=M/2,q=E/2,k=S/2,le=b+1,xe=B+1,Q=0,Y=0,oe=new y;for(let F=0;F<xe;F++){let W=F*Z-q;for(let ce=0;ce<le;ce++){let A=ce*z-U;oe[g]=A*v,oe[f]=W*_,oe[x]=k,c.push(oe.x,oe.y,oe.z),oe[g]=0,oe[f]=0,oe[x]=S>0?1:-1,h.push(oe.x,oe.y,oe.z),u.push(ce/b),u.push(1-F/B),Q+=1}}for(let F=0;F<B;F++)for(let W=0;W<b;W++){let ce=d+W+le*F,A=d+W+le*(F+1),w=d+(W+1)+le*(F+1),N=d+(W+1)+le*F;l.push(ce,A,N),l.push(A,w,N),Y+=6}o.addGroup(p,Y,L),p+=Y,d+=Q}m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,n,a,2),m("x","z","y",1,-1,e,i,-t,n,a,3),m("x","y","z",1,-1,e,t,i,n,s,4),m("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Mr(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function jt(r){let e={};for(let t=0;t<r.length;t++){let i=Mr(r[t]);for(let n in i)e[n]=i[n]}return e}function Hu(r){return r.getRenderTarget()===null?r.outputColorSpace:st.workingColorSpace}var Ss={clone:Mr,merge:jt},bt=class extends $t{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;s&&s.isTexture?t.uniforms[n]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[n]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[n]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[n]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[n]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[n]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[n]={type:"m4",value:s.toArray()}:t.uniforms[n]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},On=class extends ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=_r}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},At=class extends On{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*xr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ur*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*xr*Math.atan(Math.tan(.5*ur*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,n,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ur*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*n/l,t-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rr=-90,as=class extends ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new At(rr,1,e,t);n.layers=this.layers,this.add(n);let s=new At(rr,1,e,t);s.layers=this.layers,this.add(s);let a=new At(rr,1,e,t);a.layers=this.layers,this.add(a);let o=new At(rr,1,e,t);o.layers=this.layers,this.add(o);let l=new At(rr,1,e,t);l.layers=this.layers,this.add(l);let c=new At(rr,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===_r)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ya)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,s),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,n),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ca=class extends vt{constructor(e,t,i,n,s,a,o,l,c,h){super(e=e!==void 0?e:[],t=t!==void 0?t:mr,i,n,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},os=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];t.encoding!==void 0&&($r("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Ln?ct:Si),this.texture=new Ca(n,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Gt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Ar(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lt,blending:0});s.uniforms.tEquirect.value=t;let a=new tt(n,s),o=t.minFilter;return t.minFilter===In&&(t.minFilter=Gt),new as(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,n){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(s)}},Fo=new y,kp=new y,Wp=new Ie,_i=class{constructor(e=new y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Fo.subVectors(i,t).cross(kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Fo),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/n;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Wp.getNormalMatrix(e),n=this.coplanarPoint(Fo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bn=new zt,ea=new y,Sr=class{constructor(e=new _i,t=new _i,i=new _i,n=new _i,s=new _i,a=new _i){this.planes=[e,t,i,n,s,a]}set(e,t,i,n,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){let i=this.planes,n=e.elements,s=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],p=n[8],m=n[9],g=n[10],f=n[11],x=n[12],v=n[13],_=n[14],M=n[15];if(i[0].setComponents(l-s,d-c,f-p,M-x).normalize(),i[1].setComponents(l+s,d+c,f+p,M+x).normalize(),i[2].setComponents(l+a,d+h,f+m,M+v).normalize(),i[3].setComponents(l-a,d-h,f-m,M-v).normalize(),i[4].setComponents(l-o,d-u,f-g,M-_).normalize(),t===_r)i[5].setComponents(l+o,d+u,f+g,M+_).normalize();else{if(t!==ya)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(o,u,g,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bn)}intersectsSprite(e){return bn.center.set(0,0,0),bn.radius=.7071067811865476,bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(bn)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(ea.x=n.normal.x>0?e.max.x:e.min.x,ea.y=n.normal.y>0?e.max.y:e.min.y,ea.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gu(){let r=null,e=!1,t=null,i=null;function n(s,a){t(s,a),i=r.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function Xp(r,e){let t=e.isWebGL2,i=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),i.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let s=i.get(n);s&&(r.deleteBuffer(s.buffer),i.delete(n))},update:function(n,s){if(n.isGLBufferAttribute){let o=i.get(n);return void((!o||o.version<n.version)&&i.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}n.isInterleavedBufferAttribute&&(n=n.data);let a=i.get(n);if(a===void 0)i.set(n,(function(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=r.createBuffer(),p;if(r.bindBuffer(l,d),r.bufferData(l,c,h),o.onUploadCallback(),c instanceof Float32Array)p=r.FLOAT;else if(c instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!t)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");p=r.HALF_FLOAT}else p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else{if(!(c instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);p=r.UNSIGNED_BYTE}return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}})(n,s));else if(a.version<n.version){if(a.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,c){let h=l.array,u=l._updateRange,d=l.updateRanges;if(r.bindBuffer(c,o),u.count===-1&&d.length===0&&r.bufferSubData(c,0,h),d.length!==0){for(let p=0,m=d.length;p<m;p++){let g=d[p];t?r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count):r.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h.subarray(g.start,g.start+g.count))}l.clearUpdateRanges()}u.count!==-1&&(t?r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h,u.offset,u.count):r.bufferSubData(c,u.offset*h.BYTES_PER_ELEMENT,h.subarray(u.offset,u.offset+u.count)),u.count=-1),l.onUploadCallback()})(a.buffer,n,s),a.version=n.version}}}}var oi=class r extends Ze{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],g=[],f=[];for(let x=0;x<h;x++){let v=x*d-a;for(let _=0;_<c;_++){let M=_*u-s;m.push(M,-v,0),g.push(0,0,1),f.push(_/o),f.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<o;v++){let _=v+c*x,M=v+c*(x+1),E=v+1+c*(x+1),S=v+1+c*x;p.push(_,M,S),p.push(M,E,S)}this.setIndex(p),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(g,3)),this.setAttribute("uv",new Fe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},Xe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Se={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Mi={basic:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new we(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:jt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:jt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new we(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:jt([Se.points,Se.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:jt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:jt([Se.common,Se.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:jt([Se.sprite,Se.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:jt([Se.common,Se.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:jt([Se.lights,Se.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Mi.physical={uniforms:jt([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var ta={r:0,b:0,g:0};function jp(r,e,t,i,n,s,a){let o=new we(0),l,c,h=s===!0?0:1,u=null,d=0,p=null;function m(g,f){g.getRGB(ta,Hu(r)),i.buffers.color.setClear(ta.r,ta.g,ta.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(g,f=1){o.set(g),h=f,m(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,m(o,h)},render:function(g,f){let x=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?t:e).get(v)),v===null?m(o,h):v&&v.isColor&&(m(v,1),x=!0);let _=r.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(r.autoClear||x)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),v&&(v.isCubeTexture||v.mapping===Lr)?(c===void 0&&(c=new tt(new Ar(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Mr(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,c.material.toneMapped=st.getTransfer(v.colorSpace)!==ft,u===v&&d===v.version&&p===r.toneMapping||(c.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new tt(new oi(2,2),new bt({name:"BackgroundMaterial",uniforms:Mr(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=st.getTransfer(v.colorSpace)!==ft,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),u===v&&d===v.version&&p===r.toneMapping||(l.material.needsUpdate=!0,u=v,d=v.version,p=r.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}}}function qp(r,e,t,i){let n=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=p(null),c=l,h=!1;function u(E){return i.isWebGL2?r.bindVertexArray(E):s.bindVertexArrayOES(E)}function d(E){return i.isWebGL2?r.deleteVertexArray(E):s.deleteVertexArrayOES(E)}function p(E){let S=[],b=[],B=[];for(let L=0;L<n;L++)S[L]=0,b[L]=0,B[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:b,attributeDivisors:B,object:E,attributes:{},index:null}}function m(){let E=c.newAttributes;for(let S=0,b=E.length;S<b;S++)E[S]=0}function g(E){f(E,0)}function f(E,S){let b=c.newAttributes,B=c.enabledAttributes,L=c.attributeDivisors;b[E]=1,B[E]===0&&(r.enableVertexAttribArray(E),B[E]=1),L[E]!==S&&((i.isWebGL2?r:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](E,S),L[E]=S)}function x(){let E=c.newAttributes,S=c.enabledAttributes;for(let b=0,B=S.length;b<B;b++)S[b]!==E[b]&&(r.disableVertexAttribArray(b),S[b]=0)}function v(E,S,b,B,L,z,Z){Z===!0?r.vertexAttribIPointer(E,S,b,L,z):r.vertexAttribPointer(E,S,b,B,L,z)}function _(){M(),h=!0,c!==l&&(c=l,u(c.object))}function M(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(E,S,b,B,L){let z=!1;if(a){let Z=(function(U,q,k){let le=k.wireframe===!0,xe=o[U.id];xe===void 0&&(xe={},o[U.id]=xe);let Q=xe[q.id];Q===void 0&&(Q={},xe[q.id]=Q);let Y=Q[le];return Y===void 0&&(Y=p(i.isWebGL2?r.createVertexArray():s.createVertexArrayOES()),Q[le]=Y),Y})(B,b,S);c!==Z&&(c=Z,u(c.object)),z=(function(U,q,k,le){let xe=c.attributes,Q=q.attributes,Y=0,oe=k.getAttributes();for(let F in oe)if(oe[F].location>=0){let W=xe[F],ce=Q[F];if(ce===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor)),W===void 0||W.attribute!==ce||ce&&W.data!==ce.data)return!0;Y++}return c.attributesNum!==Y||c.index!==le})(E,B,b,L),z&&(function(U,q,k,le){let xe={},Q=q.attributes,Y=0,oe=k.getAttributes();for(let F in oe)if(oe[F].location>=0){let W=Q[F];W===void 0&&(F==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),F==="instanceColor"&&U.instanceColor&&(W=U.instanceColor));let ce={};ce.attribute=W,W&&W.data&&(ce.data=W.data),xe[F]=ce,Y++}c.attributes=xe,c.attributesNum=Y,c.index=le})(E,B,b,L)}else{let Z=S.wireframe===!0;c.geometry===B.id&&c.program===b.id&&c.wireframe===Z||(c.geometry=B.id,c.program=b.id,c.wireframe=Z,z=!0)}L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(z||h)&&(h=!1,(function(Z,U,q,k){if(i.isWebGL2===!1&&(Z.isInstancedMesh||k.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let le=k.attributes,xe=q.getAttributes(),Q=U.defaultAttributeValues;for(let Y in xe){let oe=xe[Y];if(oe.location>=0){let F=le[Y];if(F===void 0&&(Y==="instanceMatrix"&&Z.instanceMatrix&&(F=Z.instanceMatrix),Y==="instanceColor"&&Z.instanceColor&&(F=Z.instanceColor)),F!==void 0){let W=F.normalized,ce=F.itemSize,A=t.get(F);if(A===void 0)continue;let w=A.buffer,N=A.type,K=A.bytesPerElement,P=i.isWebGL2===!0&&(N===r.INT||N===r.UNSIGNED_INT||F.gpuType===Tu);if(F.isInterleavedBufferAttribute){let j=F.data,I=j.stride,D=F.offset;if(j.isInstancedInterleavedBuffer){for(let V=0;V<oe.locationSize;V++)f(oe.location+V,j.meshPerAttribute);Z.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let V=0;V<oe.locationSize;V++)g(oe.location+V);r.bindBuffer(r.ARRAY_BUFFER,w);for(let V=0;V<oe.locationSize;V++)v(oe.location+V,ce/oe.locationSize,N,W,I*K,(D+ce/oe.locationSize*V)*K,P)}else{if(F.isInstancedBufferAttribute){for(let j=0;j<oe.locationSize;j++)f(oe.location+j,F.meshPerAttribute);Z.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let j=0;j<oe.locationSize;j++)g(oe.location+j);r.bindBuffer(r.ARRAY_BUFFER,w);for(let j=0;j<oe.locationSize;j++)v(oe.location+j,ce/oe.locationSize,N,W,ce*K,ce/oe.locationSize*j*K,P)}}else if(Q!==void 0){let W=Q[Y];if(W!==void 0)switch(W.length){case 2:r.vertexAttrib2fv(oe.location,W);break;case 3:r.vertexAttrib3fv(oe.location,W);break;case 4:r.vertexAttrib4fv(oe.location,W);break;default:r.vertexAttrib1fv(oe.location,W)}}}}x()})(E,S,b,B),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))},reset:_,resetDefaultState:M,dispose:function(){_();for(let E in o){let S=o[E];for(let b in S){let B=S[b];for(let L in B)d(B[L].object),delete B[L];delete S[b]}delete o[E]}},releaseStatesOfGeometry:function(E){if(o[E.id]===void 0)return;let S=o[E.id];for(let b in S){let B=S[b];for(let L in B)d(B[L].object),delete B[L];delete S[b]}delete o[E.id]},releaseStatesOfProgram:function(E){for(let S in o){let b=o[S];if(b[E.id]===void 0)continue;let B=b[E.id];for(let L in B)d(B[L].object),delete B[L];delete b[E.id]}},initAttributes:m,enableAttribute:g,disableUnusedAttributes:x}}function Kp(r,e,t,i){let n=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){r.drawArrays(s,a,o),t.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let c,h;if(n)c=r,h="drawArraysInstanced";else if(c=e.get("ANGLE_instanced_arrays"),h="drawArraysInstancedANGLE",c===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");c[h](s,a,o,l),t.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<l;h++)this.render(a[h],o[h]);else{c.multiDrawArraysWEBGL(s,a,0,o,0,l);let h=0;for(let u=0;u<l;u++)h+=o[u];t.update(h,s,1)}}}function Jp(r,e,t){let i;function n(M){if(M==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",o=n(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,h=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),g=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),f=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,_=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:n,precision:a,logarithmicDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:d,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:g,maxVaryings:f,maxFragmentUniforms:x,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:v&&_,maxSamples:s?r.getParameter(r.MAX_SAMPLES):0}}function Yp(r){let e=this,t=null,i=0,n=!1,s=!1,a=new _i,o=new Ie,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let f=d+4*m,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,_=d;v!==m;++v,_+=4)a.copy(h[v]).applyMatrix4(x,o),a.normal.toArray(g,_),g[_+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||n;return n=u,i=h.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,f=r.get(h);if(!n||p===null||p.length===0||s&&!g)s?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let x=s?0:i,v=4*x,_=f.clippingState||null;l.value=_,_=c(p,u,v,d);for(let M=0;M!==v;++M)_[M]=t[M];f.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}}}function Zp(r){let e=new WeakMap;function t(n,s){return s===tl?n.mapping=mr:s===il&&(n.mapping=fr),n}function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping;if(s===tl||s===il){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new os(a.height/2);return o.fromEquirectangularTexture(r,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var un=class extends On{constructor(e=-1,t=1,i=1,n=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bh=[.125,.215,.35,.446,.526,.582],qr=20,Ho=new un,wh=new we,Go=null,Vo=0,zo=0,wn=(1+Math.sqrt(5))/2,sr=1/wn,Ch=[new y(1,1,1),new y(-1,1,1),new y(1,1,-1),new y(-1,1,-1),new y(0,wn,sr),new y(0,wn,-sr),new y(sr,0,wn),new y(-sr,0,wn),new y(wn,sr,0),new y(-wn,sr,0)],Er=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100){Go=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,n,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Go,Vo,zo),e.scissorTest=!1,ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Go=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gt,minFilter:Gt,generateMipmaps:!1,type:hn,format:Yt,colorSpace:Mt,depthBuffer:!1},n=Rh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rh(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],h=a,u=a-4+1+bh.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>a-4?m=bh[d-a+4-1]:d===0&&(m=0),c.push(m);let g=1/(p-2),f=-g,x=1+g,v=[f,f,x,f,x,x,f,f,x,x,f,x],_=6,M=6,E=3,S=2,b=1,B=new Float32Array(E*M*_),L=new Float32Array(S*M*_),z=new Float32Array(b*M*_);for(let U=0;U<_;U++){let q=U%3*2/3-1,k=U>2?0:-1,le=[q,k,0,q+2/3,k,0,q+2/3,k+1,0,q,k,0,q+2/3,k+1,0,q,k+1,0];B.set(le,E*M*U),L.set(v,S*M*U);let xe=[U,U,U,U,U,U];z.set(xe,b*M*U)}let Z=new Ze;Z.setAttribute("position",new je(B,E)),Z.setAttribute("uv",new je(L,S)),Z.setAttribute("faceIndex",new je(z,b)),o.push(Z),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(qr),h=new y(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,t)}return n}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Ho)}_sceneToCubeUV(e,t,i,n){let s=new At(90,1,t,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(wh),l.toneMapping=ln,l.autoClear=!1;let u=new ei({name:"PMREM.Background",side:Lt,depthWrite:!1,depthTest:!1}),d=new tt(new Ar,u),p=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,p=!0):(u.color.copy(wh),p=!0);for(let g=0;g<6;g++){let f=g%3;f===0?(s.up.set(0,a[g],0),s.lookAt(o[g],0,0)):f===1?(s.up.set(0,0,a[g]),s.lookAt(0,o[g],0)):(s.up.set(0,a[g],0),s.lookAt(0,0,o[g]));let x=this._cubeSize;ia(n,f*x,g>2?x:0,x,x),l.setRenderTarget(n),p&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===mr||e.mapping===fr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let s=n?this._cubemapMaterial:this._equirectMaterial,a=new tt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;ia(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Ho)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let n=1;n<this._lodPlanes.length;n++){let s=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),a=Ch[(n-1)%Ch.length];this._blur(e,n-1,n,s,a)}t.autoClear=i}_blur(e,t,i,n,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",s),this._halfBlur(a,e,i,i,n,"longitudinal",s)}_halfBlur(e,t,i,n,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new tt(this._lodPlanes[n],c),u=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,m=s/p,g=isFinite(s)?1+Math.floor(3*m):qr;g>qr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to 20`);let f=[],x=0;for(let M=0;M<qr;++M){let E=M/m,S=Math.exp(-E*E/2);f.push(S),M===0?x+=S:M<g&&(x+=2*S)}for(let M=0;M<f.length;M++)f[M]=f[M]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-i;let _=this._sizeLods[n];ia(t,3*_*(n>v-4?n-v+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,Ho)}};function Rh(r,e,t){let i=new Vt(r,e,t);return i.texture.mapping=Lr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ia(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Bh(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ph(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function sc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Qp(r){let e=new WeakMap,t=null;function i(n){let s=n.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(n){if(n&&n.isTexture){let s=n.mapping,a=s===tl||s===il,o=s===mr||s===fr;if(a||o){if(n.isRenderTargetTexture&&n.needsPMREMUpdate===!0){n.needsPMREMUpdate=!1;let l=e.get(n);return t===null&&(t=new Er(r)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),e.set(n,l),l.texture}if(e.has(n))return e.get(n).texture;{let l=n.image;if(a&&l&&l.height>0||o&&l&&(function(c){let h=0,u=6;for(let d=0;d<u;d++)c[d]!==void 0&&h++;return h===u})(l)){t===null&&(t=new Er(r));let c=a?t.fromEquirectangular(n):t.fromCubemap(n);return e.set(n,c),n.addEventListener("dispose",i),c.texture}return null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function $p(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=r.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let n=t(i);return n===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function em(r,e,t,i){let n={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);for(let u in c.morphAttributes){let d=c.morphAttributes[u];for(let p=0,m=d.length;p<m;p++)e.remove(d[p])}c.removeEventListener("dispose",a),delete n[c.id];let h=s.get(c);h&&(e.remove(h),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let g=h.array;d=h.version;for(let f=0,x=g.length;f<x;f+=3){let v=g[f+0],_=g[f+1],M=g[f+2];c.push(v,_,_,M,M,v)}}else{if(u===void 0)return;{let g=u.array;d=u.version;for(let f=0,x=g.length/3-1;f<x;f+=3){let v=f+0,_=f+1,M=f+2;c.push(v,_,_,M,M,v)}}}let p=new(Uu(c)?wa:ba)(c,1);p.version=d;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return n[c.id]===!0||(c.addEventListener("dispose",a),n[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],r.ARRAY_BUFFER);let h=l.morphAttributes;for(let u in h){let d=h[u];for(let p=0,m=d.length;p<m;p++)e.update(d[p],r.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let c=s.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return s.get(l)}}}function tm(r,e,t,i){let n=i.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,c){r.drawElements(s,c,a,l*o),t.update(c,s,1)},this.renderInstances=function(l,c,h){if(h===0)return;let u,d;if(n)u=r,d="drawElementsInstanced";else if(u=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",u===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[d](s,c,a,l*o,h),t.update(c,s,h)},this.renderMultiDraw=function(l,c,h){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<h;d++)this.render(l[d]/o,c[d]);else{u.multiDrawElementsWEBGL(s,c,0,a,l,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,s,1)}}}function im(r){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case r.TRIANGLES:e.triangles+=n*(t/3);break;case r.LINES:e.lines+=n*(t/2);break;case r.LINE_STRIP:e.lines+=n*(t-1);break;case r.LINE_LOOP:e.lines+=n*t;break;case r.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function nm(r,e){return r[0]-e[0]}function rm(r,e){return Math.abs(e[1])-Math.abs(r[1])}function sm(r,e,t){let i={},n=new Float32Array(8),s=new WeakMap,a=new et,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,c,h){let u=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=d!==void 0?d.length:0,m=s.get(c);if(m===void 0||m.count!==p){let q=function(){Z.dispose(),s.delete(c),c.removeEventListener("dispose",q)};m!==void 0&&m.texture.dispose();let x=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,M=c.morphAttributes.position||[],E=c.morphAttributes.normal||[],S=c.morphAttributes.color||[],b=0;x===!0&&(b=1),v===!0&&(b=2),_===!0&&(b=3);let B=c.attributes.position.count*b,L=1;B>e.maxTextureSize&&(L=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);let z=new Float32Array(B*L*4*p),Z=new Ea(z,B,L,p);Z.type=Wi,Z.needsUpdate=!0;let U=4*b;for(let k=0;k<p;k++){let le=M[k],xe=E[k],Q=S[k],Y=B*L*4*k;for(let oe=0;oe<le.count;oe++){let F=oe*U;x===!0&&(a.fromBufferAttribute(le,oe),z[Y+F+0]=a.x,z[Y+F+1]=a.y,z[Y+F+2]=a.z,z[Y+F+3]=0),v===!0&&(a.fromBufferAttribute(xe,oe),z[Y+F+4]=a.x,z[Y+F+5]=a.y,z[Y+F+6]=a.z,z[Y+F+7]=0),_===!0&&(a.fromBufferAttribute(Q,oe),z[Y+F+8]=a.x,z[Y+F+9]=a.y,z[Y+F+10]=a.z,z[Y+F+11]=Q.itemSize===4?a.w:1)}}m={count:p,texture:Z,size:new fe(B,L)},s.set(c,m),c.addEventListener("dispose",q)}let g=0;for(let x=0;x<u.length;x++)g+=u[x];let f=c.morphTargetsRelative?1:1-g;h.getUniforms().setValue(r,"morphTargetBaseInfluence",f),h.getUniforms().setValue(r,"morphTargetInfluences",u),h.getUniforms().setValue(r,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",m.size)}else{let d=u===void 0?0:u.length,p=i[c.id];if(p===void 0||p.length!==d){p=[];for(let v=0;v<d;v++)p[v]=[v,0];i[c.id]=p}for(let v=0;v<d;v++){let _=p[v];_[0]=v,_[1]=u[v]}p.sort(rm);for(let v=0;v<8;v++)v<d&&p[v][1]?(o[v][0]=p[v][0],o[v][1]=p[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(nm);let m=c.morphAttributes.position,g=c.morphAttributes.normal,f=0;for(let v=0;v<8;v++){let _=o[v],M=_[0],E=_[1];M!==Number.MAX_SAFE_INTEGER&&E?(m&&c.getAttribute("morphTarget"+v)!==m[M]&&c.setAttribute("morphTarget"+v,m[M]),g&&c.getAttribute("morphNormal"+v)!==g[M]&&c.setAttribute("morphNormal"+v,g[M]),n[v]=E,f+=E):(m&&c.hasAttribute("morphTarget"+v)===!0&&c.deleteAttribute("morphTarget"+v),g&&c.hasAttribute("morphNormal"+v)===!0&&c.deleteAttribute("morphNormal"+v),n[v]=0)}let x=c.morphTargetsRelative?1:1-f;h.getUniforms().setValue(r,"morphTargetBaseInfluence",x),h.getUniforms().setValue(r,"morphTargetInfluences",n)}}}}function am(r,e,t,i){let n=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(n.get(c)!==o&&(e.update(c),n.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),n.get(a)!==o&&(t.update(a.instanceMatrix,r.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,r.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;n.get(h)!==o&&(h.update(),n.set(h,o))}return c},dispose:function(){n=new WeakMap}}}var Tr=class extends vt{constructor(e,t,i,n,s,a,o,l,c,h){if((h=h!==void 0?h:Pn)!==Pn&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Pn&&(i=Ti),i===void 0&&h===gr&&(i=Bn),super(null,n,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:xt,this.minFilter=l!==void 0?l:xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vu=new vt,zu=new Tr(1,1);zu.compareFunction=515;var ku=new Ea,Wu=new ll,Xu=new Ca,Lh=[],Ih=[],Dh=new Float32Array(16),Oh=new Float32Array(9),Nh=new Float32Array(4);function Ir(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=Lh[n];if(s===void 0&&(s=new Float32Array(n),Lh[n]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,r[a].toArray(s,o)}return s}function Rt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function Bt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function $a(r,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function om(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function lm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;r.uniform2fv(this.addr,e),Bt(t,e)}}function cm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;r.uniform3fv(this.addr,e),Bt(t,e)}}function hm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;r.uniform4fv(this.addr,e),Bt(t,e)}}function um(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Rt(t,i))return;Nh.set(i),r.uniformMatrix2fv(this.addr,!1,Nh),Bt(t,i)}}function dm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Rt(t,i))return;Oh.set(i),r.uniformMatrix3fv(this.addr,!1,Oh),Bt(t,i)}}function pm(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Rt(t,i))return;Dh.set(i),r.uniformMatrix4fv(this.addr,!1,Dh),Bt(t,i)}}function mm(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function fm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;r.uniform2iv(this.addr,e),Bt(t,e)}}function gm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;r.uniform3iv(this.addr,e),Bt(t,e)}}function vm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;r.uniform4iv(this.addr,e),Bt(t,e)}}function _m(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function xm(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;r.uniform2uiv(this.addr,e),Bt(t,e)}}function ym(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;r.uniform3uiv(this.addr,e),Bt(t,e)}}function Am(r,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;r.uniform4uiv(this.addr,e),Bt(t,e)}}function Mm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s=this.type===r.SAMPLER_2D_SHADOW?zu:Vu;t.setTexture2D(e||s,n)}function Sm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Wu,n)}function Em(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Xu,n)}function Tm(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||ku,n)}function bm(r,e){r.uniform1fv(this.addr,e)}function wm(r,e){let t=Ir(e,this.size,2);r.uniform2fv(this.addr,t)}function Cm(r,e){let t=Ir(e,this.size,3);r.uniform3fv(this.addr,t)}function Rm(r,e){let t=Ir(e,this.size,4);r.uniform4fv(this.addr,t)}function Bm(r,e){let t=Ir(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Pm(r,e){let t=Ir(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Lm(r,e){let t=Ir(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Im(r,e){r.uniform1iv(this.addr,e)}function Dm(r,e){r.uniform2iv(this.addr,e)}function Om(r,e){r.uniform3iv(this.addr,e)}function Nm(r,e){r.uniform4iv(this.addr,e)}function Um(r,e){r.uniform1uiv(this.addr,e)}function Fm(r,e){r.uniform2uiv(this.addr,e)}function Hm(r,e){r.uniform3uiv(this.addr,e)}function Gm(r,e){r.uniform4uiv(this.addr,e)}function Vm(r,e,t){let i=this.cache,n=e.length,s=$a(t,n);Rt(i,s)||(r.uniform1iv(this.addr,s),Bt(i,s));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Vu,s[a])}function zm(r,e,t){let i=this.cache,n=e.length,s=$a(t,n);Rt(i,s)||(r.uniform1iv(this.addr,s),Bt(i,s));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Wu,s[a])}function km(r,e,t){let i=this.cache,n=e.length,s=$a(t,n);Rt(i,s)||(r.uniform1iv(this.addr,s),Bt(i,s));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Xu,s[a])}function Wm(r,e,t){let i=this.cache,n=e.length,s=$a(t,n);Rt(i,s)||(r.uniform1iv(this.addr,s),Bt(i,s));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||ku,s[a])}var cl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return fm;case 35668:case 35672:return gm;case 35669:case 35673:return vm;case 5125:return _m;case 36294:return xm;case 36295:return ym;case 36296:return Am;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}})(t.type)}},hl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return bm;case 35664:return wm;case 35665:return Cm;case 35666:return Rm;case 35674:return Bm;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Im;case 35667:case 35671:return Dm;case 35668:case 35672:return Om;case 35669:case 35673:return Nm;case 5125:return Um;case 36294:return Fm;case 36295:return Hm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Wm}})(t.type)}},ul=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,a=n.length;s!==a;++s){let o=n[s];o.setValue(e,t[o.id],i)}}},ko=/(\w+)(\])?(\[|\.)?/g;function Uh(r,e){r.seq.push(e),r.map[e.id]=e}function Xm(r,e,t){let i=r.name,n=i.length;for(ko.lastIndex=0;;){let s=ko.exec(i),a=ko.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===n){Uh(t,c===void 0?new cl(o,r,e):new hl(o,r,e));break}{let h=t.map[o];h===void 0&&(h=new ul(o),Uh(t,h)),t=h}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Xm(s,e.getUniformLocation(t,s.name),this)}}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function Fh(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}var jm=37297,qm=0;function Hh(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),n=r.getShaderInfoLog(e).trim();if(i&&n==="")return"";let s=/ERROR: 0:(\d+)/.exec(n);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)})(r.getShaderSource(e),a)}return n}function Km(r,e){let t=(function(i){let n=st.getPrimaries(st.workingColorSpace),s=st.getPrimaries(i),a;switch(n===s?a="":n===xa&&s===_a?a="LinearDisplayP3ToLinearSRGB":n===_a&&s===xa&&(a="LinearSRGBToLinearDisplayP3"),i){case Mt:case Za:return[a,"LinearTransferOETF"];case ct:case nc:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${r}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Jm(r,e){let t;switch(e){case xp:t="Linear";break;case yp:t="Reinhard";break;case Ap:t="OptimizedCineon";break;case ec:t="ACESFilmic";break;case Sp:t="AgX";break;case Mp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function ar(r){return r!==""}function Gh(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(r){return r.replace(Ym,Qm)}var Zm=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Qm(r,e){let t=Xe[e];if(t===void 0){let i=Zm.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Xe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return dl(t)}var $m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(r){return r.replace($m,ef)}function ef(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function kh(r){let e="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tf(r,e,t,i){let n=r.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(q){let k="SHADOWMAP_TYPE_BASIC";return q.shadowMapType===_u?k="SHADOWMAP_TYPE_PCF":q.shadowMapType===Ql?k="SHADOWMAP_TYPE_PCF_SOFT":q.shadowMapType===zi&&(k="SHADOWMAP_TYPE_VSM"),k})(t),c=(function(q){let k="ENVMAP_TYPE_CUBE";if(q.envMap)switch(q.envMapMode){case mr:case fr:k="ENVMAP_TYPE_CUBE";break;case Lr:k="ENVMAP_TYPE_CUBE_UV"}return k})(t),h=(function(q){let k="ENVMAP_MODE_REFLECTION";return q.envMap&&q.envMapMode===fr&&(k="ENVMAP_MODE_REFRACTION"),k})(t),u=(function(q){let k="ENVMAP_BLENDING_NONE";if(q.envMap)switch(q.combine){case Su:k="ENVMAP_BLENDING_MULTIPLY";break;case vp:k="ENVMAP_BLENDING_MIX";break;case _p:k="ENVMAP_BLENDING_ADD"}return k})(t),d=(function(q){let k=q.envMapCubeUVHeight;if(k===null)return null;let le=Math.log2(k)-2,xe=1/k;return{texelWidth:1/(3*Math.max(Math.pow(2,le),112)),texelHeight:xe,maxMip:le}})(t),p=t.isWebGL2?"":(function(q){return[q.extensionDerivatives||q.envMapCubeUVHeight||q.bumpMap||q.normalMapTangentSpace||q.clearcoatNormalMap||q.flatShading||q.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(q.extensionFragDepth||q.logarithmicDepthBuffer)&&q.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",q.extensionDrawBuffers&&q.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(q.extensionShaderTextureLOD||q.envMap||q.transmission)&&q.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ar).join(`
`)})(t),m=(function(q){return[q.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ar).join(`
`)})(t),g=(function(q){let k=[];for(let le in q){let xe=q[le];xe!==!1&&k.push("#define "+le+" "+xe)}return k.join(`
`)})(s),f,x,v,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ar).join(`
`),x.length>0&&(x+=`
`),v=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ar).join(`
`),v.length>0&&(v+=`
`)):(x=[kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),v=[p,kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ln?"#define TONE_MAPPING":"",t.toneMapping!==ln?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ln?Jm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Km("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ar).join(`
`)),a=dl(a),a=Gh(a,t),a=Vh(a,t),o=dl(o),o=Gh(o,t),o=Vh(o,t),a=zh(a),o=zh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=_+x+a,E=_+v+o,S=r.takeLinkedProgram?.(M,E,t.index0AttributeName??(t.morphTargets?"position":null));f=S?.program??n.createProgram();let b=S?.vertex??Fh(n,n.VERTEX_SHADER,M),B=S?.fragment??Fh(n,n.FRAGMENT_SHADER,E);function L(q){if(r.debug.checkShaderErrors){let k=n.getProgramInfoLog(f).trim(),le=n.getShaderInfoLog(b).trim(),xe=n.getShaderInfoLog(B).trim(),Q=!0,Y=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(Q=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,f,b,B);else{let oe=Hh(n,b,"vertex"),F=Hh(n,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Program Info Log: `+k+`
`+oe+`
`+F)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):le!==""&&xe!==""||(Y=!1);Y&&(q.diagnostics={runnable:Q,programLog:k,vertexShader:{log:le,prefix:x},fragmentShader:{log:xe,prefix:v}})}n.deleteShader(b),n.deleteShader(B),z=new pr(n,f),Z=(function(k,le){let xe={},Q=k.getProgramParameter(le,k.ACTIVE_ATTRIBUTES);for(let Y=0;Y<Q;Y++){let oe=k.getActiveAttrib(le,Y),F=oe.name,W=1;oe.type===k.FLOAT_MAT2&&(W=2),oe.type===k.FLOAT_MAT3&&(W=3),oe.type===k.FLOAT_MAT4&&(W=4),xe[F]={type:oe.type,location:k.getAttribLocation(le,F),locationSize:W}}return xe})(n,f)}let z,Z;S||(n.attachShader(f,b),n.attachShader(f,B),t.index0AttributeName!==void 0?n.bindAttribLocation(f,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f)),this.getUniforms=function(){return z===void 0&&L(this),z},this.getAttributes=function(){return Z===void 0&&L(this),Z};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=n.getProgramParameter(f,jm)),U},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qm++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=B,this}var nf=0,pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ml(e),t.set(e,i)),i}},ml=class{constructor(e){this.id=nf++,this.code=e,this.usedTimes=0}};function rf(r,e,t,i,n,s,a){let o=new Ta,l=new pl,c=[],h=n.isWebGL2,u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return f===0?"uv":`uv${f}`}return{getParameters:function(f,x,v,_,M){let E=_.fog,S=M.geometry,b=f.isMeshStandardMaterial?_.environment:null,B=(f.isMeshStandardMaterial?t:e).get(f.envMap||b),L=B&&B.mapping===Lr?B.image.height:null,z=m[f.type];f.precision!==null&&(p=n.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let Z=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,U=Z!==void 0?Z.length:0,q,k,le,xe,Q=0;if(S.morphAttributes.position!==void 0&&(Q=1),S.morphAttributes.normal!==void 0&&(Q=2),S.morphAttributes.color!==void 0&&(Q=3),z){let He=Mi[z];q=He.vertexShader,k=He.fragmentShader}else q=f.vertexShader,k=f.fragmentShader,l.update(f),le=l.getVertexShaderID(f),xe=l.getFragmentShaderID(f);let Y=r.getRenderTarget(),oe=M.isInstancedMesh===!0,F=M.isBatchedMesh===!0,W=!!f.map,ce=!!f.matcap,A=!!B,w=!!f.aoMap,N=!!f.lightMap,K=!!f.bumpMap,P=!!f.normalMap,j=!!f.displacementMap,I=!!f.emissiveMap,D=!!f.metalnessMap,V=!!f.roughnessMap,re=f.anisotropy>0,ae=f.clearcoat>0,T=f.iridescence>0,X=f.sheen>0,H=f.transmission>0,J=re&&!!f.anisotropyMap,ue=ae&&!!f.clearcoatMap,$=ae&&!!f.clearcoatNormalMap,de=ae&&!!f.clearcoatRoughnessMap,ve=T&&!!f.iridescenceMap,Me=T&&!!f.iridescenceThicknessMap,ge=X&&!!f.sheenColorMap,_e=X&&!!f.sheenRoughnessMap,ye=!!f.specularMap,Ae=!!f.specularColorMap,Ee=!!f.specularIntensityMap,Be=H&&!!f.transmissionMap,be=H&&!!f.thicknessMap,ke=!!f.gradientMap,Je=!!f.alphaMap,qe=f.alphaTest>0,Oe=!!f.alphaHash,Ue=!!f.extensions,Ge=!!S.attributes.uv1,te=!!S.attributes.uv2,We=!!S.attributes.uv3,pt=ln;return f.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(pt=r.toneMapping)),{isWebGL2:h,shaderID:z,shaderType:f.type,shaderName:f.name,vertexShader:q,fragmentShader:k,defines:f.defines,customVertexShaderID:le,customFragmentShaderID:xe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:F,instancing:oe,instancingColor:oe&&M.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Y===null?r.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Mt,map:W,matcap:ce,envMap:A,envMapMode:A&&B.mapping,envMapCubeUVHeight:L,aoMap:w,lightMap:N,bumpMap:K,normalMap:P,displacementMap:d&&j,emissiveMap:I,normalMapObjectSpace:P&&f.normalMapType===1,normalMapTangentSpace:P&&f.normalMapType===0,metalnessMap:D,roughnessMap:V,anisotropy:re,anisotropyMap:J,clearcoat:ae,clearcoatMap:ue,clearcoatNormalMap:$,clearcoatRoughnessMap:de,iridescence:T,iridescenceMap:ve,iridescenceThicknessMap:Me,sheen:X,sheenColorMap:ge,sheenRoughnessMap:_e,specularMap:ye,specularColorMap:Ae,specularIntensityMap:Ee,transmission:H,transmissionMap:Be,thicknessMap:be,gradientMap:ke,opaque:f.transparent===!1&&f.blending===1,alphaMap:Je,alphaTest:qe,alphaHash:Oe,combine:f.combine,mapUv:W&&g(f.map.channel),aoMapUv:w&&g(f.aoMap.channel),lightMapUv:N&&g(f.lightMap.channel),bumpMapUv:K&&g(f.bumpMap.channel),normalMapUv:P&&g(f.normalMap.channel),displacementMapUv:j&&g(f.displacementMap.channel),emissiveMapUv:I&&g(f.emissiveMap.channel),metalnessMapUv:D&&g(f.metalnessMap.channel),roughnessMapUv:V&&g(f.roughnessMap.channel),anisotropyMapUv:J&&g(f.anisotropyMap.channel),clearcoatMapUv:ue&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:$&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&g(f.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:_e&&g(f.sheenRoughnessMap.channel),specularMapUv:ye&&g(f.specularMap.channel),specularColorMapUv:Ae&&g(f.specularColorMap.channel),specularIntensityMapUv:Ee&&g(f.specularIntensityMap.channel),transmissionMapUv:Be&&g(f.transmissionMap.channel),thicknessMapUv:be&&g(f.thicknessMap.channel),alphaMapUv:Je&&g(f.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(P||re),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,vertexUv1s:Ge,vertexUv2s:te,vertexUv3s:We,pointsUvs:M.isPoints===!0&&!!S.attributes.uv&&(W||Je),fog:!!E,useFog:f.fog===!0,fogExp2:E&&E.isFogExp2,flatShading:f.flatShading===!0,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:M.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:Q,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:r.shadowMap.enabled&&v.length>0,shadowMapType:r.shadowMap.type,toneMapping:pt,useLegacyLights:r._useLegacyLights,decodeVideoTexture:W&&f.map.isVideoTexture===!0&&st.getTransfer(f.map.colorSpace)===ft,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===2,flipSided:f.side===Lt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionDerivatives:Ue&&f.extensions.derivatives===!0,extensionFragDepth:Ue&&f.extensions.fragDepth===!0,extensionDrawBuffers:Ue&&f.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ue&&f.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ue&&f.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()}},getProgramCacheKey:function(f){let x=[];if(f.shaderID?x.push(f.shaderID):(x.push(f.customVertexShaderID),x.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)x.push(v),x.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)})(x,f),(function(v,_){o.disableAll(),_.isWebGL2&&o.enable(0),_.supportsVertexTextures&&o.enable(1),_.instancing&&o.enable(2),_.instancingColor&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.skinning&&o.enable(4),_.morphTargets&&o.enable(5),_.morphNormals&&o.enable(6),_.morphColors&&o.enable(7),_.premultipliedAlpha&&o.enable(8),_.shadowMapEnabled&&o.enable(9),_.useLegacyLights&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),v.push(o.mask)})(x,f),x.push(r.outputColorSpace)),x.push(f.customProgramCacheKey),x.join()},getUniforms:function(f){let x=m[f.type],v;if(x){let _=Mi[x];v=Ss.clone(_.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,x){let v;for(let _=0,M=c.length;_<M;_++){let E=c[_];if(E.cacheKey===x){v=E,++v.usedTimes;break}}return v===void 0&&(v=new tf(r,x,f,s),c.push(v)),v},releaseProgram:function(f){if(--f.usedTimes==0){let x=c.indexOf(f);c[x]=c[c.length-1],c.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:c,dispose:function(){l.dispose()}}}function sf(){let r=new WeakMap;return{get:function(e){let t=r.get(e);return t===void 0&&(t={},r.set(e,t)),t},remove:function(e){r.delete(e)},update:function(e,t,i){r.get(e)[t]=i},dispose:function(){r=new WeakMap}}}function af(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Wh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Xh(){let r=[],e=0,t=[],i=[],n=[];function s(a,o,l,c,h,u){let d=r[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},r[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=s(a,o,l,c,h,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=r.length;a<o;a++){let l=r[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||af),i.length>1&&i.sort(o||Wh),n.length>1&&n.sort(o||Wh)}}}function of(){let r=new WeakMap;return{get:function(e,t){let i=r.get(e),n;return i===void 0?(n=new Xh,r.set(e,[n])):t>=i.length?(n=new Xh,i.push(n)):n=i[t],n},dispose:function(){r=new WeakMap}}}function lf(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new y,color:new we};break;case"SpotLight":t={position:new y,direction:new y,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new y,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new y,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new y,halfWidth:new y,halfHeight:new y}}return r[e.id]=t,t}}}var cf=0;function hf(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function uf(r,e){let t=new lf,i=(function(){let l={};return{get:function(c){if(l[c.id]!==void 0)return l[c.id];let h;switch(c.type){case"DirectionalLight":case"SpotLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":h={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3}}return l[c.id]=h,h}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new y);let s=new y,a=new Ce,o=new Ce;return{setup:function(l,c){let h=0,u=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let p=0,m=0,g=0,f=0,x=0,v=0,_=0,M=0,E=0,S=0,b=0;l.sort(hf);let B=c===!0?Math.PI:1;for(let z=0,Z=l.length;z<Z;z++){let U=l[z],q=U.color,k=U.intensity,le=U.distance,xe=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=q.r*k*B,u+=q.g*k*B,d+=q.b*k*B;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(U.sh.coefficients[Q],k);b++}else if(U.isDirectionalLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*B),U.castShadow){let Y=U.shadow,oe=i.get(U);oe.shadowBias=Y.bias,oe.shadowNormalBias=Y.normalBias,oe.shadowRadius=Y.radius,oe.shadowMapSize=Y.mapSize,n.directionalShadow[p]=oe,n.directionalShadowMap[p]=xe,n.directionalShadowMatrix[p]=U.shadow.matrix,v++}n.directional[p]=Q,p++}else if(U.isSpotLight){let Q=t.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(q).multiplyScalar(k*B),Q.distance=le,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[g]=Q;let Y=U.shadow;if(U.map&&(n.spotLightMap[E]=U.map,E++,Y.updateMatrices(U),U.castShadow&&S++),n.spotLightMatrix[g]=Y.matrix,U.castShadow){let oe=i.get(U);oe.shadowBias=Y.bias,oe.shadowNormalBias=Y.normalBias,oe.shadowRadius=Y.radius,oe.shadowMapSize=Y.mapSize,n.spotShadow[g]=oe,n.spotShadowMap[g]=xe,M++}g++}else if(U.isRectAreaLight){let Q=t.get(U);Q.color.copy(q).multiplyScalar(k),Q.halfWidth.set(.5*U.width,0,0),Q.halfHeight.set(0,.5*U.height,0),n.rectArea[f]=Q,f++}else if(U.isPointLight){let Q=t.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*B),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let Y=U.shadow,oe=i.get(U);oe.shadowBias=Y.bias,oe.shadowNormalBias=Y.normalBias,oe.shadowRadius=Y.radius,oe.shadowMapSize=Y.mapSize,oe.shadowCameraNear=Y.camera.near,oe.shadowCameraFar=Y.camera.far,n.pointShadow[m]=oe,n.pointShadowMap[m]=xe,n.pointShadowMatrix[m]=U.shadow.matrix,_++}n.point[m]=Q,m++}else if(U.isHemisphereLight){let Q=t.get(U);Q.skyColor.copy(U.color).multiplyScalar(k*B),Q.groundColor.copy(U.groundColor).multiplyScalar(k*B),n.hemi[x]=Q,x++}}f>0&&(e.isWebGL2?r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;L.directionalLength===p&&L.pointLength===m&&L.spotLength===g&&L.rectAreaLength===f&&L.hemiLength===x&&L.numDirectionalShadows===v&&L.numPointShadows===_&&L.numSpotShadows===M&&L.numSpotMaps===E&&L.numLightProbes===b||(n.directional.length=p,n.spot.length=g,n.rectArea.length=f,n.point.length=m,n.hemi.length=x,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=M+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=b,L.directionalLength=p,L.pointLength=m,L.spotLength=g,L.rectAreaLength=f,L.hemiLength=x,L.numDirectionalShadows=v,L.numPointShadows=_,L.numSpotShadows=M,L.numSpotMaps=E,L.numLightProbes=b,n.version=cf++)},setupView:function(l,c){let h=0,u=0,d=0,p=0,m=0,g=c.matrixWorldInverse;for(let f=0,x=l.length;f<x;f++){let v=l[f];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),o.identity(),a.copy(v.matrixWorld),a.premultiply(g),o.extractRotation(a),_.halfWidth.set(.5*v.width,0,0),_.halfHeight.set(0,.5*v.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let _=n.hemi[m];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(g),m++}}},state:n}}function jh(r,e){let t=new uf(r,e),i=[],n=[];return{init:function(){i.length=0,n.length=0},state:{lightsArray:i,shadowsArray:n,lights:t},setupLights:function(s){t.setup(i,s)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){n.push(s)}}}function df(r,e){let t=new WeakMap;return{get:function(i,n=0){let s=t.get(i),a;return s===void 0?(a=new jh(r,e),t.set(i,[a])):n>=s.length?(a=new jh(r,e),s.push(a)):a=s[n],a},dispose:function(){t=new WeakMap}}}var ls=class extends $t{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends $t{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pf(r,e,t){let i=new Sr,n=new fe,s=new fe,a=new et,o=new ls({depthPacking:3201}),l=new fl,c={},h=t.maxTextureSize,u={[ai]:Lt,[Lt]:ai,2:2},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ze;m.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new tt(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let x=this.type;function v(S,b){let B=e.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Vt(n.x,n.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,r.setRenderTarget(S.mapPass),r.clear(),r.renderBufferDirect(b,null,B,d,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,r.setRenderTarget(S.map),r.clear(),r.renderBufferDirect(b,null,B,p,g,null)}function _(S,b,B,L){let z=null,Z=B.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(Z!==void 0)z=Z;else if(z=B.isPointLight===!0?l:o,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let U=z.uuid,q=b.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let le=k[q];le===void 0&&(le=z.clone(),k[q]=le,b.addEventListener("dispose",E)),z=le}return z.visible=b.visible,z.wireframe=b.wireframe,z.side=L===zi?b.shadowSide!==null?b.shadowSide:b.side:b.shadowSide!==null?b.shadowSide:u[b.side],z.alphaMap=b.alphaMap,z.alphaTest=b.alphaTest,z.map=b.map,z.clipShadows=b.clipShadows,z.clippingPlanes=b.clippingPlanes,z.clipIntersection=b.clipIntersection,z.displacementMap=b.displacementMap,z.displacementScale=b.displacementScale,z.displacementBias=b.displacementBias,z.wireframeLinewidth=b.wireframeLinewidth,z.linewidth=b.linewidth,B.isPointLight===!0&&z.isMeshDistanceMaterial===!0&&(r.properties.get(z).light=B),z}function M(S,b,B,L,z){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===zi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld);let U=e.update(S),q=S.material;if(Array.isArray(q)){let k=U.groups;for(let le=0,xe=k.length;le<xe;le++){let Q=k[le],Y=q[Q.materialIndex];if(Y&&Y.visible){let oe=_(S,Y,L,z);S.onBeforeShadow(r,S,b,B,U,oe,Q),r.renderBufferDirect(B,null,U,oe,S,Q),S.onAfterShadow(r,S,b,B,U,oe,Q)}}}else if(q.visible){let k=_(S,q,L,z);S.onBeforeShadow(r,S,b,B,U,k,null),r.renderBufferDirect(B,null,U,k,S,null),S.onAfterShadow(r,S,b,B,U,k,null)}}let Z=S.children;for(let U=0,q=Z.length;U<q;U++)M(Z[U],b,B,L,z)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let B=c[b],L=S.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}this.render=function(S,b,B){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let L=r.getRenderTarget(),z=r.getActiveCubeFace(),Z=r.getActiveMipmapLevel(),U=r.state;U.setBlending(0),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let q=x!==zi&&this.type===zi,k=x===zi&&this.type!==zi;for(let le=0,xe=S.length;le<xe;le++){let Q=S[le],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;n.copy(Y.mapSize);let oe=Y.getFrameExtents();if(n.multiply(oe),s.copy(Y.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/oe.x),n.x=s.x*oe.x,Y.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/oe.y),n.y=s.y*oe.y,Y.mapSize.y=s.y)),Y.map===null||q===!0||k===!0){let W=this.type!==zi?{minFilter:xt,magFilter:xt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Vt(n.x,n.y,W),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}r.setRenderTarget(Y.map),r.clear();let F=Y.getViewportCount();for(let W=0;W<F;W++){let ce=Y.getViewport(W);a.set(s.x*ce.x,s.y*ce.y,s.x*ce.z,s.y*ce.w),U.viewport(a),Y.updateMatrices(Q,W),i=Y.getFrustum(),M(b,B,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===zi&&v(Y,B),Y.needsUpdate=!1}x=this.type,f.needsUpdate=!1,r.setRenderTarget(L,z,Z)}}function mf(r,e,t){let i=t.isWebGL2,n=new function(){let T=!1,X=new et,H=null,J=new et(0,0,0,0);return{setMask:function(ue){H===ue||T||(r.colorMask(ue,ue,ue,ue),H=ue)},setLocked:function(ue){T=ue},setClear:function(ue,$,de,ve,Me){Me===!0&&(ue*=ve,$*=ve,de*=ve),X.set(ue,$,de,ve),J.equals(X)===!1&&(r.clearColor(ue,$,de,ve),J.copy(X))},reset:function(){T=!1,H=null,J.set(-1,0,0,0)}}},s=new function(){let T=!1,X=null,H=null,J=null;return{setTest:function(ue){ue?K(r.DEPTH_TEST):P(r.DEPTH_TEST)},setMask:function(ue){X===ue||T||(r.depthMask(ue),X=ue)},setFunc:function(ue){if(H!==ue){switch(ue){case 0:r.depthFunc(r.NEVER);break;case 1:r.depthFunc(r.ALWAYS);break;case 2:r.depthFunc(r.LESS);break;case 3:default:r.depthFunc(r.LEQUAL);break;case 4:r.depthFunc(r.EQUAL);break;case 5:r.depthFunc(r.GEQUAL);break;case 6:r.depthFunc(r.GREATER);break;case 7:r.depthFunc(r.NOTEQUAL)}H=ue}},setLocked:function(ue){T=ue},setClear:function(ue){J!==ue&&(r.clearDepth(ue),J=ue)},reset:function(){T=!1,X=null,H=null,J=null}}},a=new function(){let T=!1,X=null,H=null,J=null,ue=null,$=null,de=null,ve=null,Me=null;return{setTest:function(ge){T||(ge?K(r.STENCIL_TEST):P(r.STENCIL_TEST))},setMask:function(ge){X===ge||T||(r.stencilMask(ge),X=ge)},setFunc:function(ge,_e,ye){H===ge&&J===_e&&ue===ye||(r.stencilFunc(ge,_e,ye),H=ge,J=_e,ue=ye)},setOp:function(ge,_e,ye){$===ge&&de===_e&&ve===ye||(r.stencilOp(ge,_e,ye),$=ge,de=_e,ve=ye)},setLocked:function(ge){T=ge},setClear:function(ge){Me!==ge&&(r.clearStencil(ge),Me=ge)},reset:function(){T=!1,X=null,H=null,J=null,ue=null,$=null,de=null,ve=null,Me=null}}},o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],p=null,m=!1,g=null,f=null,x=null,v=null,_=null,M=null,E=null,S=new we(0,0,0),b=0,B=!1,L=null,z=null,Z=null,U=null,q=null,k=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,xe=0,Q=r.getParameter(r.VERSION);Q.indexOf("WebGL")!==-1?(xe=parseFloat(/^WebGL (\d)/.exec(Q)[1]),le=xe>=1):Q.indexOf("OpenGL ES")!==-1&&(xe=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),le=xe>=2);let Y=null,oe={},F=r.getParameter(r.SCISSOR_BOX),W=r.getParameter(r.VIEWPORT),ce=new et().fromArray(F),A=new et().fromArray(W);function w(T,X,H,J){let ue=new Uint8Array(4),$=r.createTexture();r.bindTexture(T,$),r.texParameteri(T,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(T,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let de=0;de<H;de++)!i||T!==r.TEXTURE_3D&&T!==r.TEXTURE_2D_ARRAY?r.texImage2D(X+de,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ue):r.texImage3D(X,0,r.RGBA,1,1,J,0,r.RGBA,r.UNSIGNED_BYTE,ue);return $}let N={};function K(T){c[T]!==!0&&(r.enable(T),c[T]=!0)}function P(T){c[T]!==!1&&(r.disable(T),c[T]=!1)}N[r.TEXTURE_2D]=w(r.TEXTURE_2D,r.TEXTURE_2D,1),N[r.TEXTURE_CUBE_MAP]=w(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(N[r.TEXTURE_2D_ARRAY]=w(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),N[r.TEXTURE_3D]=w(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),n.setClear(0,0,0,1),s.setClear(1),a.setClear(0),K(r.DEPTH_TEST),s.setFunc(3),V(!1),re(1),K(r.CULL_FACE),D(0);let j={[Cn]:r.FUNC_ADD,101:r.FUNC_SUBTRACT,102:r.FUNC_REVERSE_SUBTRACT};if(i)j[103]=r.MIN,j[104]=r.MAX;else{let T=e.get("EXT_blend_minmax");T!==null&&(j[103]=T.MIN_EXT,j[104]=T.MAX_EXT)}let I={200:r.ZERO,201:r.ONE,202:r.SRC_COLOR,[ns]:r.SRC_ALPHA,210:r.SRC_ALPHA_SATURATE,208:r.DST_COLOR,206:r.DST_ALPHA,203:r.ONE_MINUS_SRC_COLOR,[el]:r.ONE_MINUS_SRC_ALPHA,209:r.ONE_MINUS_DST_COLOR,207:r.ONE_MINUS_DST_ALPHA,211:r.CONSTANT_COLOR,212:r.ONE_MINUS_CONSTANT_COLOR,213:r.CONSTANT_ALPHA,214:r.ONE_MINUS_CONSTANT_ALPHA};function D(T,X,H,J,ue,$,de,ve,Me,ge){if(T!==0){if(m===!1&&(K(r.BLEND),m=!0),T===5)ue=ue||X,$=$||H,de=de||J,X===f&&ue===_||(r.blendEquationSeparate(j[X],j[ue]),f=X,_=ue),H===x&&J===v&&$===M&&de===E||(r.blendFuncSeparate(I[H],I[J],I[$],I[de]),x=H,v=J,M=$,E=de),ve.equals(S)!==!1&&Me===b||(r.blendColor(ve.r,ve.g,ve.b,Me),S.copy(ve),b=Me),g=T,B=!1;else if(T!==g||ge!==B){if(f===Cn&&_===Cn||(r.blendEquation(r.FUNC_ADD),f=Cn,_=Cn),ge)switch(T){case 1:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.ONE,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}else switch(T){case 1:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case 2:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case 3:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case 4:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T)}x=null,v=null,M=null,E=null,S.set(0,0,0),b=0,g=T,B=ge}}else m===!0&&(P(r.BLEND),m=!1)}function V(T){L!==T&&(T?r.frontFace(r.CW):r.frontFace(r.CCW),L=T)}function re(T){T!==0?(K(r.CULL_FACE),T!==z&&(T===1?r.cullFace(r.BACK):T===2?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):P(r.CULL_FACE),z=T}function ae(T,X,H){T?(K(r.POLYGON_OFFSET_FILL),U===X&&q===H||(r.polygonOffset(X,H),U=X,q=H)):P(r.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:s,stencil:a},enable:K,disable:P,bindFramebuffer:function(T,X){return h[T]!==X&&(r.bindFramebuffer(T,X),h[T]=X,i&&(T===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=X),T===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=X)),!0)},drawBuffers:function(T,X){let H=d,J=!1;if(T)if(H=u.get(X),H===void 0&&(H=[],u.set(X,H)),T.isWebGLMultipleRenderTargets){let ue=T.texture;if(H.length!==ue.length||H[0]!==r.COLOR_ATTACHMENT0){for(let $=0,de=ue.length;$<de;$++)H[$]=r.COLOR_ATTACHMENT0+$;H.length=ue.length,J=!0}}else H[0]!==r.COLOR_ATTACHMENT0&&(H[0]=r.COLOR_ATTACHMENT0,J=!0);else H[0]!==r.BACK&&(H[0]=r.BACK,J=!0);J&&(t.isWebGL2?r.drawBuffers(H):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(H))},useProgram:function(T){return p!==T&&(r.useProgram(T),p=T,!0)},setBlending:D,setMaterial:function(T,X){T.side===2?P(r.CULL_FACE):K(r.CULL_FACE);let H=T.side===Lt;X&&(H=!H),V(H),T.blending===1&&T.transparent===!1?D(0):D(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),s.setFunc(T.depthFunc),s.setTest(T.depthTest),s.setMask(T.depthWrite),n.setMask(T.colorWrite);let J=T.stencilWrite;a.setTest(J),J&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ae(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):P(r.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:V,setCullFace:re,setLineWidth:function(T){T!==Z&&(le&&r.lineWidth(T),Z=T)},setPolygonOffset:ae,setScissorTest:function(T){T?K(r.SCISSOR_TEST):P(r.SCISSOR_TEST)},activeTexture:function(T){T===void 0&&(T=r.TEXTURE0+k-1),Y!==T&&(r.activeTexture(T),Y=T)},bindTexture:function(T,X,H){H===void 0&&(H=Y===null?r.TEXTURE0+k-1:Y);let J=oe[H];J===void 0&&(J={type:void 0,texture:void 0},oe[H]=J),J.type===T&&J.texture===X||(Y!==H&&(r.activeTexture(H),Y=H),r.bindTexture(T,X||N[T]),J.type=T,J.texture=X)},unbindTexture:function(){let T=oe[Y];T!==void 0&&T.type!==void 0&&(r.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)},compressedTexImage2D:function(){try{r.compressedTexImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexImage3D:function(){try{r.compressedTexImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage2D:function(){try{r.texImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texImage3D:function(){try{r.texImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},updateUBOMapping:function(T,X){let H=l.get(X);H===void 0&&(H=new WeakMap,l.set(X,H));let J=H.get(T);J===void 0&&(J=r.getUniformBlockIndex(X,T.name),H.set(T,J))},uniformBlockBinding:function(T,X){let H=l.get(X).get(T);o.get(X)!==H&&(r.uniformBlockBinding(X,H,T.__bindingPointIndex),o.set(X,H))},texStorage2D:function(){try{r.texStorage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texStorage3D:function(){try{r.texStorage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage2D:function(){try{r.texSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},texSubImage3D:function(){try{r.texSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage2D:function(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},compressedTexSubImage3D:function(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(T){console.error("THREE.WebGLState:",T)}},scissor:function(T){ce.equals(T)===!1&&(r.scissor(T.x,T.y,T.z,T.w),ce.copy(T))},viewport:function(T){A.equals(T)===!1&&(r.viewport(T.x,T.y,T.z,T.w),A.copy(T))},reset:function(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),i===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),c={},Y=null,oe={},h={},u=new WeakMap,d=[],p=null,m=!1,g=null,f=null,x=null,v=null,_=null,M=null,E=null,S=new we(0,0,0),b=0,B=!1,L=null,z=null,Z=null,U=null,q=null,ce.set(0,0,r.canvas.width,r.canvas.height),A.set(0,0,r.canvas.width,r.canvas.height),n.reset(),s.reset(),a.reset()}}}function ff(r,e,t,i,n,s,a){let o=n.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,w){return p?new OffscreenCanvas(A,w):ss("canvas")}function g(A,w,N,K){let P=1;if((A.width>K||A.height>K)&&(P=K/Math.max(A.width,A.height)),P<1||w===!0){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let j=w?Aa:Math.floor,I=j(P*A.width),D=j(P*A.height);u===void 0&&(u=m(I,D));let V=N?m(I,D):u;return V.width=I,V.height=D,V.getContext("2d").drawImage(A,0,0,I,D),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+I+"x"+D+")."),V}return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A}return A}function f(A){return al(A.width)&&al(A.height)}function x(A,w){return A.generateMipmaps&&w&&A.minFilter!==xt&&A.minFilter!==Gt}function v(A){r.generateMipmap(A)}function _(A,w,N,K,P=!1){if(o===!1)return w;if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=w;if(w===r.RED&&(N===r.FLOAT&&(j=r.R32F),N===r.HALF_FLOAT&&(j=r.R16F),N===r.UNSIGNED_BYTE&&(j=r.R8)),w===r.RED_INTEGER&&(N===r.UNSIGNED_BYTE&&(j=r.R8UI),N===r.UNSIGNED_SHORT&&(j=r.R16UI),N===r.UNSIGNED_INT&&(j=r.R32UI),N===r.BYTE&&(j=r.R8I),N===r.SHORT&&(j=r.R16I),N===r.INT&&(j=r.R32I)),w===r.RG&&(N===r.FLOAT&&(j=r.RG32F),N===r.HALF_FLOAT&&(j=r.RG16F),N===r.UNSIGNED_BYTE&&(j=r.RG8)),w===r.RGBA){let I=P?va:st.getTransfer(K);N===r.FLOAT&&(j=r.RGBA32F),N===r.HALF_FLOAT&&(j=r.RGBA16F),N===r.UNSIGNED_BYTE&&(j=I===ft?r.SRGB8_ALPHA8:r.RGBA8),N===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),N===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return j!==r.R16F&&j!==r.R32F&&j!==r.RG16F&&j!==r.RG32F&&j!==r.RGBA16F&&j!==r.RGBA32F||e.get("EXT_color_buffer_float"),j}function M(A,w,N){return x(A,N)===!0||A.isFramebufferTexture&&A.minFilter!==xt&&A.minFilter!==Gt?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function E(A){return A===xt||A===fa||A===Zr?r.NEAREST:r.LINEAR}function S(A){let w=A.target;w.removeEventListener("dispose",S),(function(N){let K=i.get(N);if(K.__webglInit===void 0)return;let P=N.source,j=d.get(P);if(j){let I=j[K.__cacheKey];I.usedTimes--,I.usedTimes===0&&B(N),Object.keys(j).length===0&&d.delete(P)}i.remove(N)})(w),w.isVideoTexture&&h.delete(w)}function b(A){let w=A.target;w.removeEventListener("dispose",b),(function(N){let K=N.texture,P=i.get(N),j=i.get(K);if(j.__webglTexture!==void 0&&(r.deleteTexture(j.__webglTexture),a.memory.textures--),N.depthTexture&&N.depthTexture.dispose(),N.isWebGLCubeRenderTarget)for(let I=0;I<6;I++){if(Array.isArray(P.__webglFramebuffer[I]))for(let D=0;D<P.__webglFramebuffer[I].length;D++)r.deleteFramebuffer(P.__webglFramebuffer[I][D]);else r.deleteFramebuffer(P.__webglFramebuffer[I]);P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer[I])}else{if(Array.isArray(P.__webglFramebuffer))for(let I=0;I<P.__webglFramebuffer.length;I++)r.deleteFramebuffer(P.__webglFramebuffer[I]);else r.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&r.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&r.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let I=0;I<P.__webglColorRenderbuffer.length;I++)P.__webglColorRenderbuffer[I]&&r.deleteRenderbuffer(P.__webglColorRenderbuffer[I]);P.__webglDepthRenderbuffer&&r.deleteRenderbuffer(P.__webglDepthRenderbuffer)}if(N.isWebGLMultipleRenderTargets)for(let I=0,D=K.length;I<D;I++){let V=i.get(K[I]);V.__webglTexture&&(r.deleteTexture(V.__webglTexture),a.memory.textures--),i.remove(K[I])}i.remove(K),i.remove(N)})(w)}function B(A){let w=i.get(A);r.deleteTexture(w.__webglTexture);let N=A.source;delete d.get(N)[w.__cacheKey],a.memory.textures--}let L=0;function z(A,w){let N=i.get(A);if(A.isVideoTexture&&(function(K){let P=a.render.frame;h.get(K)!==P&&(h.set(K,P),K.update())})(A),A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){let K=A.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(K.complete!==!1)return void xe(N,A,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}t.bindTexture(r.TEXTURE_2D,N.__webglTexture,r.TEXTURE0+w)}let Z={[Xi]:r.REPEAT,[xi]:r.CLAMP_TO_EDGE,[rs]:r.MIRRORED_REPEAT},U={[xt]:r.NEAREST,[fa]:r.NEAREST_MIPMAP_NEAREST,[Zr]:r.NEAREST_MIPMAP_LINEAR,[Gt]:r.LINEAR,[tc]:r.LINEAR_MIPMAP_NEAREST,[In]:r.LINEAR_MIPMAP_LINEAR},q={512:r.NEVER,519:r.ALWAYS,513:r.LESS,515:r.LEQUAL,514:r.EQUAL,518:r.GEQUAL,516:r.GREATER,517:r.NOTEQUAL};function k(A,w,N){if(N?(r.texParameteri(A,r.TEXTURE_WRAP_S,Z[w.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,Z[w.wrapT]),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,Z[w.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,U[w.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,U[w.minFilter])):(r.texParameteri(A,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(A,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),A!==r.TEXTURE_3D&&A!==r.TEXTURE_2D_ARRAY||r.texParameteri(A,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),w.wrapS===xi&&w.wrapT===xi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(A,r.TEXTURE_MAG_FILTER,E(w.magFilter)),r.texParameteri(A,r.TEXTURE_MIN_FILTER,E(w.minFilter)),w.minFilter!==xt&&w.minFilter!==Gt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let K=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===xt||w.minFilter!==Zr&&w.minFilter!==In||w.type===Wi&&e.has("OES_texture_float_linear")===!1||o===!1&&w.type===hn&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(r.texParameterf(A,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function le(A,w){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",S));let K=w.source,P=d.get(K);P===void 0&&(P={},d.set(K,P));let j=(function(I){let D=[];return D.push(I.wrapS),D.push(I.wrapT),D.push(I.wrapR||0),D.push(I.magFilter),D.push(I.minFilter),D.push(I.anisotropy),D.push(I.internalFormat),D.push(I.format),D.push(I.type),D.push(I.generateMipmaps),D.push(I.premultiplyAlpha),D.push(I.flipY),D.push(I.unpackAlignment),D.push(I.colorSpace),D.join()})(w);if(j!==A.__cacheKey){P[j]===void 0&&(P[j]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,N=!0),P[j].usedTimes++;let I=P[A.__cacheKey];I!==void 0&&(P[A.__cacheKey].usedTimes--,I.usedTimes===0&&B(w)),A.__cacheKey=j,A.__webglTexture=P[j].texture}return N}function xe(A,w,N){let K=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=r.TEXTURE_3D);let P=le(A,w),j=w.source;t.bindTexture(K,A.__webglTexture,r.TEXTURE0+N);let I=i.get(j);if(j.version!==I.__version||P===!0){t.activeTexture(r.TEXTURE0+N);let D=st.getPrimaries(st.workingColorSpace),V=w.colorSpace===Si?null:st.getPrimaries(w.colorSpace),re=w.colorSpace===Si||D===V?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ae=(function(_e){return!o&&(_e.wrapS!==xi||_e.wrapT!==xi||_e.minFilter!==xt&&_e.minFilter!==Gt)})(w)&&f(w.image)===!1,T=g(w.image,ae,!1,n.maxTextureSize);T=ce(w,T);let X=f(T)||o,H=s.convert(w.format,w.colorSpace),J,ue=s.convert(w.type),$=_(w.internalFormat,H,ue,w.colorSpace,w.isVideoTexture);k(K,w,X);let de=w.mipmaps,ve=o&&w.isVideoTexture!==!0&&$!==Pu,Me=I.__version===void 0||P===!0,ge=M(w,T,X);if(w.isDepthTexture)$=r.DEPTH_COMPONENT,o?$=w.type===Wi?r.DEPTH_COMPONENT32F:w.type===Ti?r.DEPTH_COMPONENT24:w.type===Bn?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT16:w.type===Wi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===Pn&&$===r.DEPTH_COMPONENT&&w.type!==ic&&w.type!==Ti&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Ti,ue=s.convert(w.type)),w.format===gr&&$===r.DEPTH_COMPONENT&&($=r.DEPTH_STENCIL,w.type!==Bn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=Bn,ue=s.convert(w.type))),Me&&(ve?t.texStorage2D(r.TEXTURE_2D,1,$,T.width,T.height):t.texImage2D(r.TEXTURE_2D,0,$,T.width,T.height,0,H,ue,null));else if(w.isDataTexture)if(de.length>0&&X){ve&&Me&&t.texStorage2D(r.TEXTURE_2D,ge,$,de[0].width,de[0].height);for(let _e=0,ye=de.length;_e<ye;_e++)J=de[_e],ve?t.texSubImage2D(r.TEXTURE_2D,_e,0,0,J.width,J.height,H,ue,J.data):t.texImage2D(r.TEXTURE_2D,_e,$,J.width,J.height,0,H,ue,J.data);w.generateMipmaps=!1}else ve?(Me&&t.texStorage2D(r.TEXTURE_2D,ge,$,T.width,T.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,H,ue,T.data)):t.texImage2D(r.TEXTURE_2D,0,$,T.width,T.height,0,H,ue,T.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ge,$,de[0].width,de[0].height,T.depth);for(let _e=0,ye=de.length;_e<ye;_e++)J=de[_e],w.format!==Yt?H!==null?ve?t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,J.width,J.height,T.depth,H,J.data,0,0):t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,_e,$,J.width,J.height,T.depth,0,J.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?t.texSubImage3D(r.TEXTURE_2D_ARRAY,_e,0,0,0,J.width,J.height,T.depth,H,ue,J.data):t.texImage3D(r.TEXTURE_2D_ARRAY,_e,$,J.width,J.height,T.depth,0,H,ue,J.data)}else{ve&&Me&&t.texStorage2D(r.TEXTURE_2D,ge,$,de[0].width,de[0].height);for(let _e=0,ye=de.length;_e<ye;_e++)J=de[_e],w.format!==Yt?H!==null?ve?t.compressedTexSubImage2D(r.TEXTURE_2D,_e,0,0,J.width,J.height,H,J.data):t.compressedTexImage2D(r.TEXTURE_2D,_e,$,J.width,J.height,0,J.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?t.texSubImage2D(r.TEXTURE_2D,_e,0,0,J.width,J.height,H,ue,J.data):t.texImage2D(r.TEXTURE_2D,_e,$,J.width,J.height,0,H,ue,J.data)}else if(w.isDataArrayTexture)ve?(Me&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ge,$,T.width,T.height,T.depth),t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,T.width,T.height,T.depth,H,ue,T.data)):t.texImage3D(r.TEXTURE_2D_ARRAY,0,$,T.width,T.height,T.depth,0,H,ue,T.data);else if(w.isData3DTexture)ve?(Me&&t.texStorage3D(r.TEXTURE_3D,ge,$,T.width,T.height,T.depth),t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,T.width,T.height,T.depth,H,ue,T.data)):t.texImage3D(r.TEXTURE_3D,0,$,T.width,T.height,T.depth,0,H,ue,T.data);else if(w.isFramebufferTexture){if(Me)if(ve)t.texStorage2D(r.TEXTURE_2D,ge,$,T.width,T.height);else{let _e=T.width,ye=T.height;for(let Ae=0;Ae<ge;Ae++)t.texImage2D(r.TEXTURE_2D,Ae,$,_e,ye,0,H,ue,null),_e>>=1,ye>>=1}}else if(de.length>0&&X){ve&&Me&&t.texStorage2D(r.TEXTURE_2D,ge,$,de[0].width,de[0].height);for(let _e=0,ye=de.length;_e<ye;_e++)J=de[_e],ve?t.texSubImage2D(r.TEXTURE_2D,_e,0,0,H,ue,J):t.texImage2D(r.TEXTURE_2D,_e,$,H,ue,J);w.generateMipmaps=!1}else ve?(Me&&t.texStorage2D(r.TEXTURE_2D,ge,$,T.width,T.height),t.texSubImage2D(r.TEXTURE_2D,0,0,0,H,ue,T)):t.texImage2D(r.TEXTURE_2D,0,$,H,ue,T);x(w,X)&&v(K),I.__version=j.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function Q(A,w,N,K,P,j){let I=s.convert(N.format,N.colorSpace),D=s.convert(N.type),V=_(N.internalFormat,I,D,N.colorSpace);if(!i.get(w).__hasExternalTextures){let re=Math.max(1,w.width>>j),ae=Math.max(1,w.height>>j);P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY?t.texImage3D(P,j,V,re,ae,w.depth,0,I,D,null):t.texImage2D(P,j,V,re,ae,0,I,D,null)}t.bindFramebuffer(r.FRAMEBUFFER,A),W(w)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,K,P,i.get(N).__webglTexture,0,F(w)):(P===r.TEXTURE_2D||P>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,K,P,i.get(N).__webglTexture,j),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Y(A,w,N){if(r.bindRenderbuffer(r.RENDERBUFFER,A),w.depthBuffer&&!w.stencilBuffer){let K=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(N||W(w)){let P=w.depthTexture;P&&P.isDepthTexture&&(P.type===Wi?K=r.DEPTH_COMPONENT32F:P.type===Ti&&(K=r.DEPTH_COMPONENT24));let j=F(w);W(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,j,K,w.width,w.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,j,K,w.width,w.height)}else r.renderbufferStorage(r.RENDERBUFFER,K,w.width,w.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,A)}else if(w.depthBuffer&&w.stencilBuffer){let K=F(w);N&&W(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,K,r.DEPTH24_STENCIL8,w.width,w.height):W(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,K,r.DEPTH24_STENCIL8,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,A)}else{let K=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let P=0;P<K.length;P++){let j=K[P],I=s.convert(j.format,j.colorSpace),D=s.convert(j.type),V=_(j.internalFormat,I,D,j.colorSpace),re=F(w);N&&W(w)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,re,V,w.width,w.height):W(w)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,re,V,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,V,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function oe(A){let w=i.get(A),N=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");(function(K,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,K),!P.depthTexture||!P.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(P.depthTexture).__webglTexture&&P.depthTexture.image.width===P.width&&P.depthTexture.image.height===P.height||(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),z(P.depthTexture,0);let j=i.get(P.depthTexture).__webglTexture,I=F(P);if(P.depthTexture.format===Pn)W(P)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,j,0);else{if(P.depthTexture.format!==gr)throw new Error("Unknown depthTexture format");W(P)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0,I):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,j,0)}})(w.__webglFramebuffer,A)}else if(N){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]=r.createRenderbuffer(),Y(w.__webglDepthbuffer[K],A,!1)}else t.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=r.createRenderbuffer(),Y(w.__webglDepthbuffer,A,!1);t.bindFramebuffer(r.FRAMEBUFFER,null)}function F(A){return Math.min(n.maxSamples,A.samples)}function W(A){let w=i.get(A);return o&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ce(A,w){let N=A.colorSpace,K=A.format,P=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===rl||N!==Mt&&N!==Si&&(st.getTransfer(N)===ft?o===!1?e.has("EXT_sRGB")===!0&&K===Yt?(A.format=rl,A.minFilter=Gt,A.generateMipmaps=!1):w=Ma.sRGBToLinear(w):K===Yt&&P===Zt||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),w}this.allocateTextureUnit=function(){let A=L;return A>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+n.maxTextures),L+=1,A},this.resetTextureUnits=function(){L=0},this.setTexture2D=z,this.setTexture2DArray=function(A,w){let N=i.get(A);A.version>0&&N.__version!==A.version?xe(N,A,w):t.bindTexture(r.TEXTURE_2D_ARRAY,N.__webglTexture,r.TEXTURE0+w)},this.setTexture3D=function(A,w){let N=i.get(A);A.version>0&&N.__version!==A.version?xe(N,A,w):t.bindTexture(r.TEXTURE_3D,N.__webglTexture,r.TEXTURE0+w)},this.setTextureCube=function(A,w){let N=i.get(A);A.version>0&&N.__version!==A.version?(function(K,P,j){if(P.image.length!==6)return;let I=le(K,P),D=P.source;t.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture,r.TEXTURE0+j);let V=i.get(D);if(D.version!==V.__version||I===!0){t.activeTexture(r.TEXTURE0+j);let re=st.getPrimaries(st.workingColorSpace),ae=P.colorSpace===Si?null:st.getPrimaries(P.colorSpace),T=P.colorSpace===Si||re===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,P.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,P.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,T);let X=P.isCompressedTexture||P.image[0].isCompressedTexture,H=P.image[0]&&P.image[0].isDataTexture,J=[];for(let Ee=0;Ee<6;Ee++)J[Ee]=X||H?H?P.image[Ee].image:P.image[Ee]:g(P.image[Ee],!1,!0,n.maxCubemapSize),J[Ee]=ce(P,J[Ee]);let ue=J[0],$=f(ue)||o,de=s.convert(P.format,P.colorSpace),ve=s.convert(P.type),Me=_(P.internalFormat,de,ve,P.colorSpace),ge=o&&P.isVideoTexture!==!0,_e=V.__version===void 0||I===!0,ye,Ae=M(P,ue,$);if(k(r.TEXTURE_CUBE_MAP,P,$),X){ge&&_e&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Ae,Me,ue.width,ue.height);for(let Ee=0;Ee<6;Ee++){ye=J[Ee].mipmaps;for(let Be=0;Be<ye.length;Be++){let be=ye[Be];P.format!==Yt?de!==null?ge?t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Be,0,0,be.width,be.height,de,be.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Be,Me,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Be,0,0,be.width,be.height,de,ve,be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Be,Me,be.width,be.height,0,de,ve,be.data)}}}else{ye=P.mipmaps,ge&&_e&&(ye.length>0&&Ae++,t.texStorage2D(r.TEXTURE_CUBE_MAP,Ae,Me,J[0].width,J[0].height));for(let Ee=0;Ee<6;Ee++)if(H){ge?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,J[Ee].width,J[Ee].height,de,ve,J[Ee].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,J[Ee].width,J[Ee].height,0,de,ve,J[Ee].data);for(let Be=0;Be<ye.length;Be++){let be=ye[Be].image[Ee].image;ge?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Be+1,0,0,be.width,be.height,de,ve,be.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Be+1,Me,be.width,be.height,0,de,ve,be.data)}}else{ge?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,de,ve,J[Ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Me,de,ve,J[Ee]);for(let Be=0;Be<ye.length;Be++){let be=ye[Be];ge?t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Be+1,0,0,de,ve,be.image[Ee]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Be+1,Me,de,ve,be.image[Ee])}}}x(P,$)&&v(r.TEXTURE_CUBE_MAP),V.__version=D.version,P.onUpdate&&P.onUpdate(P)}K.__version=P.version})(N,A,w):t.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+w)},this.rebindTextures=function(A,w,N){let K=i.get(A);w!==void 0&&Q(K.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),N!==void 0&&oe(A)},this.setupRenderTarget=function(A){let w=A.texture,N=i.get(A),K=i.get(w);A.addEventListener("dispose",b),A.isWebGLMultipleRenderTargets!==!0&&(K.__webglTexture===void 0&&(K.__webglTexture=r.createTexture()),K.__version=w.version,a.memory.textures++);let P=A.isWebGLCubeRenderTarget===!0,j=A.isWebGLMultipleRenderTargets===!0,I=f(A)||o;if(P){N.__webglFramebuffer=[];for(let D=0;D<6;D++)if(o&&w.mipmaps&&w.mipmaps.length>0){N.__webglFramebuffer[D]=[];for(let V=0;V<w.mipmaps.length;V++)N.__webglFramebuffer[D][V]=r.createFramebuffer()}else N.__webglFramebuffer[D]=r.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){N.__webglFramebuffer=[];for(let D=0;D<w.mipmaps.length;D++)N.__webglFramebuffer[D]=r.createFramebuffer()}else N.__webglFramebuffer=r.createFramebuffer();if(j)if(n.drawBuffers){let D=A.texture;for(let V=0,re=D.length;V<re;V++){let ae=i.get(D[V]);ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&W(A)===!1){let D=j?w:[w];N.__webglMultisampledFramebuffer=r.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let V=0;V<D.length;V++){let re=D[V];N.__webglColorRenderbuffer[V]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,N.__webglColorRenderbuffer[V]);let ae=s.convert(re.format,re.colorSpace),T=s.convert(re.type),X=_(re.internalFormat,ae,T,re.colorSpace,A.isXRRenderTarget===!0),H=F(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,H,X,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+V,r.RENDERBUFFER,N.__webglColorRenderbuffer[V])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=r.createRenderbuffer(),Y(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(P){t.bindTexture(r.TEXTURE_CUBE_MAP,K.__webglTexture),k(r.TEXTURE_CUBE_MAP,w,I);for(let D=0;D<6;D++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let V=0;V<w.mipmaps.length;V++)Q(N.__webglFramebuffer[D][V],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,V);else Q(N.__webglFramebuffer[D],A,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);x(w,I)&&v(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(j){let D=A.texture;for(let V=0,re=D.length;V<re;V++){let ae=D[V],T=i.get(ae);t.bindTexture(r.TEXTURE_2D,T.__webglTexture),k(r.TEXTURE_2D,ae,I),Q(N.__webglFramebuffer,A,ae,r.COLOR_ATTACHMENT0+V,r.TEXTURE_2D,0),x(ae,I)&&v(r.TEXTURE_2D)}t.unbindTexture()}else{let D=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?D=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(D,K.__webglTexture),k(D,w,I),o&&w.mipmaps&&w.mipmaps.length>0)for(let V=0;V<w.mipmaps.length;V++)Q(N.__webglFramebuffer[V],A,w,r.COLOR_ATTACHMENT0,D,V);else Q(N.__webglFramebuffer,A,w,r.COLOR_ATTACHMENT0,D,0);x(w,I)&&v(D),t.unbindTexture()}A.depthBuffer&&oe(A)},this.updateRenderTargetMipmap=function(A){let w=f(A)||o,N=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let K=0,P=N.length;K<P;K++){let j=N[K];if(x(j,w)){let I=A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,D=i.get(j).__webglTexture;t.bindTexture(I,D),v(I),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(A){if(o&&A.samples>0&&W(A)===!1){let w=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],N=A.width,K=A.height,P=r.COLOR_BUFFER_BIT,j=[],I=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,D=i.get(A),V=A.isWebGLMultipleRenderTargets===!0;if(V)for(let re=0;re<w.length;re++)t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,D.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglFramebuffer);for(let re=0;re<w.length;re++){j.push(r.COLOR_ATTACHMENT0+re),A.depthBuffer&&j.push(I);let ae=D.__ignoreDepthValues!==void 0&&D.__ignoreDepthValues;if(ae===!1&&(A.depthBuffer&&(P|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&(P|=r.STENCIL_BUFFER_BIT)),V&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,D.__webglColorRenderbuffer[re]),ae===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[I]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[I])),V){let T=i.get(w[re]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,T,0)}r.blitFramebuffer(0,0,N,K,0,0,N,K,P,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,j)}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),V)for(let re=0;re<w.length;re++){t.bindFramebuffer(r.FRAMEBUFFER,D.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.RENDERBUFFER,D.__webglColorRenderbuffer[re]);let ae=i.get(w[re]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,D.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+re,r.TEXTURE_2D,ae,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,D.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=W}function gf(r,e,t){let i=t.isWebGL2;return{convert:function(n,s=""){let a,o=st.getTransfer(s);if(n===Zt)return r.UNSIGNED_BYTE;if(n===bu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===wu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return r.BYTE;if(n===1011)return r.SHORT;if(n===ic)return r.UNSIGNED_SHORT;if(n===Tu)return r.INT;if(n===Ti)return r.UNSIGNED_INT;if(n===Wi)return r.FLOAT;if(n===hn)return i?r.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(n===1021)return r.ALPHA;if(n===Yt)return r.RGBA;if(n===1024)return r.LUMINANCE;if(n===1025)return r.LUMINANCE_ALPHA;if(n===Pn)return r.DEPTH_COMPONENT;if(n===gr)return r.DEPTH_STENCIL;if(n===rl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(n===1028)return r.RED;if(n===Cu)return r.RED_INTEGER;if(n===1030)return r.RG;if(n===Ru)return r.RG_INTEGER;if(n===Bu)return r.RGBA_INTEGER;if(n===go||n===vo||n===_o||n===xo)if(o===ft){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(n===go)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_o)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(n===go)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_o)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Uc||n===Fc||n===Hc||n===Gc){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(n===Uc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===Pu)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(n===Vc||n===zc){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(n===Vc)return o===ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===zc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(n===kc||n===Wc||n===Xc||n===jc||n===qc||n===Kc||n===Jc||n===Yc||n===Zc||n===Qc||n===$c||n===eh||n===th||n===ih){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(n===kc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===eh)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===th)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ih)return o===ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===yo||n===nh||n===rh){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(n===yo)return o===ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===36283||n===sh||n===ah||n===oh){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(n===yo)return a.COMPRESSED_RED_RGTC1_EXT;if(n===sh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ah)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===Bn?i?r.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):r[n]!==void 0?r[n]:null}}}var gl=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},yt=class extends ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},vf={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let g of e.hand.values()){let f=t.getJointPose(g,i),x=this._getHandJoint(c,g);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},vl=class extends ji{constructor(e,t){super();let i=this,n=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,g=t.getContextAttributes(),f=null,x=null,v=[],_=[],M=new fe,E=null,S=new At;S.layers.enable(1),S.viewport=new et;let b=new At;b.layers.enable(2),b.viewport=new et;let B=[S,b],L=new gl;L.layers.enable(1),L.layers.enable(2);let z=null,Z=null;function U(F){let W=_.indexOf(F.inputSource);if(W===-1)return;let ce=v[W];ce!==void 0&&(ce.update(F.inputSource,F.frame,c||a),ce.dispatchEvent({type:F.type,data:F.inputSource}))}function q(){n.removeEventListener("select",U),n.removeEventListener("selectstart",U),n.removeEventListener("selectend",U),n.removeEventListener("squeeze",U),n.removeEventListener("squeezestart",U),n.removeEventListener("squeezeend",U),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",k);for(let F=0;F<v.length;F++){let W=_[F];W!==null&&(_[F]=null,v[F].disconnect(W))}z=null,Z=null,e.setRenderTarget(f),p=null,d=null,u=null,n=null,x=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}function k(F){for(let W=0;W<F.removed.length;W++){let ce=F.removed[W],A=_.indexOf(ce);A>=0&&(_[A]=null,v[A].disconnect(ce))}for(let W=0;W<F.added.length;W++){let ce=F.added[W],A=_.indexOf(ce);if(A===-1){for(let N=0;N<v.length;N++){if(N>=_.length){_.push(ce),A=N;break}if(_[N]===null){_[N]=ce,A=N;break}}if(A===-1)break}let w=v[A];w&&w.connect(ce)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let W=v[F];return W===void 0&&(W=new es,v[F]=W),W.getTargetRaySpace()},this.getControllerGrip=function(F){let W=v[F];return W===void 0&&(W=new es,v[F]=W),W.getGripSpace()},this.getHand=function(F){let W=v[F];return W===void 0&&(W=new es,v[F]=W),W.getHandSpace()},this.setFramebufferScaleFactor=function(F){s=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(F){if(n=F,n!==null){if(f=e.getRenderTarget(),n.addEventListener("select",U),n.addEventListener("selectstart",U),n.addEventListener("selectend",U),n.addEventListener("squeeze",U),n.addEventListener("squeezestart",U),n.addEventListener("squeezeend",U),n.addEventListener("end",q),n.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),n.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let W={antialias:n.renderState.layers!==void 0||g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(n,t,W),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Vt(p.framebufferWidth,p.framebufferHeight,{format:Yt,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let W=null,ce=null,A=null;g.depth&&(A=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,W=g.stencil?gr:Pn,ce=g.stencil?Bn:Ti);let w={colorFormat:t.RGBA8,depthFormat:A,scaleFactor:s};u=new XRWebGLBinding(n,t),d=u.createProjectionLayer(w),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Vt(d.textureWidth,d.textureHeight,{format:Yt,type:Zt,depthTexture:new Tr(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0}),e.properties.get(x).__ignoreDepthValues=d.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),oe.setContext(n),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode};let le=new y,xe=new y;function Q(F,W){W===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(W.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(n===null)return;L.near=b.near=S.near=F.near,L.far=b.far=S.far=F.far,z===L.near&&Z===L.far||(n.updateRenderState({depthNear:L.near,depthFar:L.far}),z=L.near,Z=L.far);let W=F.parent,ce=L.cameras;Q(L,W);for(let A=0;A<ce.length;A++)Q(ce[A],W);ce.length===2?(function(A,w,N){le.setFromMatrixPosition(w.matrixWorld),xe.setFromMatrixPosition(N.matrixWorld);let K=le.distanceTo(xe),P=w.projectionMatrix.elements,j=N.projectionMatrix.elements,I=P[14]/(P[10]-1),D=P[14]/(P[10]+1),V=(P[9]+1)/P[5],re=(P[9]-1)/P[5],ae=(P[8]-1)/P[0],T=(j[8]+1)/j[0],X=I*ae,H=I*T,J=K/(-ae+T),ue=J*-ae;w.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(ue),A.translateZ(J),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert();let $=I+J,de=D+J,ve=X-ue,Me=H+(K-ue),ge=V*D/de*$,_e=re*D/de*$;A.projectionMatrix.makePerspective(ve,Me,ge,_e,$,de),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()})(L,S,b):L.projectionMatrix.copy(S.projectionMatrix),(function(A,w,N){N===null?A.matrix.copy(w.matrixWorld):(A.matrix.copy(N.matrixWorld),A.matrix.invert(),A.matrix.multiply(w.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(w.projectionMatrix),A.projectionMatrixInverse.copy(w.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=2*xr*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)})(F,L,W)},this.getCamera=function(){return L},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(F){l=F,d!==null&&(d.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)};let Y=null,oe=new Gu;oe.setAnimationLoop((function(F,W){if(h=W.getViewerPose(c||a),m=W,h!==null){let ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let A=!1;ce.length!==L.cameras.length&&(L.cameras.length=0,A=!0);for(let w=0;w<ce.length;w++){let N=ce[w],K=null;if(p!==null)K=p.getViewport(N);else{let j=u.getViewSubImage(d,N);K=j.viewport,w===0&&(e.setRenderTargetTextures(x,j.colorTexture,d.ignoreDepthValues?void 0:j.depthStencilTexture),e.setRenderTarget(x))}let P=B[w];P===void 0&&(P=new At,P.layers.enable(w),P.viewport=new et,B[w]=P),P.matrix.fromArray(N.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(N.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(K.x,K.y,K.width,K.height),w===0&&(L.matrix.copy(P.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),A===!0&&L.cameras.push(P)}}for(let ce=0;ce<v.length;ce++){let A=_[ce],w=v[ce];A!==null&&w!==void 0&&w.update(A,W,c||a)}Y&&Y(F,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),m=null})),this.setAnimationLoop=function(F){Y=F},this.dispose=function(){}}};function _f(r,e){function t(n,s){n.matrixAutoUpdate===!0&&n.updateMatrix(),s.value.copy(n.matrix)}function i(n,s){n.opacity.value=s.opacity,s.color&&n.diffuse.value.copy(s.color),s.emissive&&n.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(n.map.value=s.map,t(s.map,n.mapTransform)),s.alphaMap&&(n.alphaMap.value=s.alphaMap,t(s.alphaMap,n.alphaMapTransform)),s.bumpMap&&(n.bumpMap.value=s.bumpMap,t(s.bumpMap,n.bumpMapTransform),n.bumpScale.value=s.bumpScale,s.side===Lt&&(n.bumpScale.value*=-1)),s.normalMap&&(n.normalMap.value=s.normalMap,t(s.normalMap,n.normalMapTransform),n.normalScale.value.copy(s.normalScale),s.side===Lt&&n.normalScale.value.negate()),s.displacementMap&&(n.displacementMap.value=s.displacementMap,t(s.displacementMap,n.displacementMapTransform),n.displacementScale.value=s.displacementScale,n.displacementBias.value=s.displacementBias),s.emissiveMap&&(n.emissiveMap.value=s.emissiveMap,t(s.emissiveMap,n.emissiveMapTransform)),s.specularMap&&(n.specularMap.value=s.specularMap,t(s.specularMap,n.specularMapTransform)),s.alphaTest>0&&(n.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(n.envMap.value=a,n.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=s.reflectivity,n.ior.value=s.ior,n.refractionRatio.value=s.refractionRatio),s.lightMap){n.lightMap.value=s.lightMap;let o=r._useLegacyLights===!0?Math.PI:1;n.lightMapIntensity.value=s.lightMapIntensity*o,t(s.lightMap,n.lightMapTransform)}s.aoMap&&(n.aoMap.value=s.aoMap,n.aoMapIntensity.value=s.aoMapIntensity,t(s.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,s){s.color.getRGB(n.fogColor.value,Hu(r)),s.isFog?(n.fogNear.value=s.near,n.fogFar.value=s.far):s.isFogExp2&&(n.fogDensity.value=s.density)},refreshMaterialUniforms:function(n,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(n,s):s.isMeshToonMaterial?(i(n,s),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(n,s)):s.isMeshPhongMaterial?(i(n,s),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(n,s)):s.isMeshStandardMaterial?(i(n,s),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),e.get(h).envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(n,s),s.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Lt&&c.clearcoatNormalScale.value.negate())),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(n,s,l)):s.isMeshMatcapMaterial?(i(n,s),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(n,s)):s.isMeshDepthMaterial?i(n,s):s.isMeshDistanceMaterial?(i(n,s),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(n,s)):s.isMeshNormalMaterial?i(n,s):s.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(n,s),s.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(n,s)):s.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s,a,o):s.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(n,s):s.isShadowMaterial?(n.color.value.copy(s.color),n.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function xf(r,e,t,i){let n={},s={},a=[],o=t.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(u,d,p,m){let g=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof g=="number"||typeof g=="boolean"?g:g.clone(),!0;{let x=m[f];if(typeof g=="number"||typeof g=="boolean"){if(x!==g)return m[f]=g,!0}else if(x.equals(g)===!1)return x.copy(g),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),r.deleteBuffer(n[d.id]),delete n[d.id],delete s[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(f){let x=f.uniforms,v=0,_=16;for(let E=0,S=x.length;E<S;E++){let b=Array.isArray(x[E])?x[E]:[x[E]];for(let B=0,L=b.length;B<L;B++){let z=b[B],Z=Array.isArray(z.value)?z.value:[z.value];for(let U=0,q=Z.length;U<q;U++){let k=c(Z[U]),le=v%_;le!==0&&_-le<k.boundary&&(v+=_-le),z.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=k.storage}}}let M=v%_;M>0&&(v+=_-M),f.__size=v,f.__cache={}})(u),p=(function(f){let x=(function(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=x;let v=r.createBuffer(),_=f.__size,M=f.usage;return r.bindBuffer(r.UNIFORM_BUFFER,v),r.bufferData(r.UNIFORM_BUFFER,_,M),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,v),v})(u),n[u.id]=p,u.addEventListener("dispose",h));let m=d.program;i.updateUBOMapping(u,m);let g=e.render.frame;s[u.id]!==g&&((function(f){let x=n[f.id],v=f.uniforms,_=f.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let M=0,E=v.length;M<E;M++){let S=Array.isArray(v[M])?v[M]:[v[M]];for(let b=0,B=S.length;b<B;b++){let L=S[b];if(l(L,M,b,_)===!0){let z=L.__offset,Z=Array.isArray(L.value)?L.value:[L.value],U=0;for(let q=0;q<Z.length;q++){let k=Z[q],le=c(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,r.bufferSubData(r.UNIFORM_BUFFER,z+U,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,U),U+=le.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,z,L.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)})(u),s[u.id]=g)},dispose:function(){for(let u in n)r.deleteBuffer(n[u]);a=[],n={},s={}}}}var cs=class{constructor(e={}){let{canvas:t=bp(),context:i=null,depth:n=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e,d;this.isWebGLRenderer=!0,d=i!==null?i.getContextAttributes().alpha:a;let p=new Uint32Array(4),m=new Int32Array(4),g=null,f=null,x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ct,this._useLegacyLights=!1,this.toneMapping=ln,this.toneMappingExposure=1;let _=this,M=!1,E=0,S=0,b=null,B=-1,L=null,z=new et,Z=new et,U=null,q=new we(0),k=0,le=t.width,xe=t.height,Q=1,Y=null,oe=null,F=new et(0,0,le,xe),W=new et(0,0,le,xe),ce=!1,A=new Sr,w=!1,N=!1,K=null,P=new Ce,j=new fe,I=new y,D={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function V(){return b===null?Q:1}let re,ae,T,X,H,J,ue,$,de,ve,Me,ge,_e,ye,Ae,Ee,Be,be,ke,Je,qe,Oe,Ue,Ge,te=i;function We(C,ie){for(let se=0;se<C.length;se++){let R=C[se],G=t.getContext(R,ie);if(G!==null)return G}return null}try{let C={alpha:!0,depth:n,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",It,!1),t.addEventListener("webglcontextcreationerror",qt,!1),te===null){let ie=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&ie.shift(),te=We(ie,C),te===null)throw We(ie)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&te instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),te.getShaderPrecisionFormat===void 0&&(te.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}function pt(){re=new $p(te),ae=new Jp(te,re,e),re.init(ae),Oe=new gf(te,re,ae),T=new mf(te,re,ae),X=new im(te),H=new sf,J=new ff(te,re,T,H,ae,Oe,X),ue=new Zp(_),$=new Qp(_),de=new Xp(te,ae),Ue=new qp(te,re,de,ae),ve=new em(te,de,X,Ue),Me=new am(te,ve,de,X),ke=new sm(te,ae,J),Ee=new Yp(H),ge=new rf(_,ue,$,re,ae,Ue,Ee),_e=new _f(_,H),ye=new of,Ae=new df(re,ae),be=new jp(_,ue,$,T,Me,d,l),Be=new pf(_,Me,ae),Ge=new xf(te,X,ae,T),Je=new Kp(te,re,X,ae),qe=new tm(te,re,X,ae),X.programs=ge.programs,_.capabilities=ae,_.extensions=re,_.properties=H,_.renderLists=ye,_.shadowMap=Be,_.state=T,_.info=X}pt();let He=new vl(_,te);function mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let C=X.autoReset,ie=Be.enabled,se=Be.autoUpdate,R=Be.needsUpdate,G=Be.type;pt(),X.autoReset=C,Be.enabled=ie,Be.autoUpdate=se,Be.needsUpdate=R,Be.type=G}function qt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Dt(C){let ie=C.target;ie.removeEventListener("dispose",Dt),(function(se){(function(R){let G=H.get(R).programs;G!==void 0&&(G.forEach((function(ee){ge.releaseProgram(ee)})),R.isShaderMaterial&&ge.releaseShaderCache(R))})(se),H.remove(se)})(ie)}function _t(C,ie,se){C.transparent===!0&&C.side===2&&C.forceSinglePass===!1?(C.side=Lt,C.needsUpdate=!0,Wt(C,ie,se),C.side=ai,C.needsUpdate=!0,Wt(C,ie,se),C.side=2):Wt(C,ie,se)}this.xr=He,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(le,xe,!1))},this.getSize=function(C){return C.set(le,xe)},this.setSize=function(C,ie,se=!0){He.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(le=C,xe=ie,t.width=Math.floor(C*Q),t.height=Math.floor(ie*Q),se===!0&&(t.style.width=C+"px",t.style.height=ie+"px"),this.setViewport(0,0,C,ie))},this.getDrawingBufferSize=function(C){return C.set(le*Q,xe*Q).floor()},this.setDrawingBufferSize=function(C,ie,se){le=C,xe=ie,Q=se,t.width=Math.floor(C*se),t.height=Math.floor(ie*se),this.setViewport(0,0,C,ie)},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(F)},this.setViewport=function(C,ie,se,R){C.isVector4?F.set(C.x,C.y,C.z,C.w):F.set(C,ie,se,R),T.viewport(z.copy(F).multiplyScalar(Q).floor())},this.getScissor=function(C){return C.copy(W)},this.setScissor=function(C,ie,se,R){C.isVector4?W.set(C.x,C.y,C.z,C.w):W.set(C,ie,se,R),T.scissor(Z.copy(W).multiplyScalar(Q).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(C){T.setScissorTest(ce=C)},this.setOpaqueSort=function(C){Y=C},this.setTransparentSort=function(C){oe=C},this.getClearColor=function(C){return C.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(C=!0,ie=!0,se=!0){let R=0;if(C){let G=!1;if(b!==null){let ee=b.texture.format;G=ee===Bu||ee===Ru||ee===Cu}if(G){let ee=b.texture.type,he=ee===Zt||ee===Ti||ee===ic||ee===Bn||ee===bu||ee===wu,pe=be.getClearColor(),O=be.getClearAlpha(),ne=pe.r,me=pe.g,Te=pe.b;he?(p[0]=ne,p[1]=me,p[2]=Te,p[3]=O,te.clearBufferuiv(te.COLOR,0,p)):(m[0]=ne,m[1]=me,m[2]=Te,m[3]=O,te.clearBufferiv(te.COLOR,0,m))}else R|=te.COLOR_BUFFER_BIT}ie&&(R|=te.DEPTH_BUFFER_BIT),se&&(R|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",It,!1),t.removeEventListener("webglcontextcreationerror",qt,!1),ye.dispose(),Ae.dispose(),H.dispose(),ue.dispose(),$.dispose(),Me.dispose(),Ue.dispose(),Ge.dispose(),ge.dispose(),He.dispose(),He.removeEventListener("sessionstart",Ne),He.removeEventListener("sessionend",nt),K&&(K.dispose(),K=null),rt.stop()},this.renderBufferDirect=function(C,ie,se,R,G,ee){ie===null&&(ie=D);let he=G.isMesh&&G.matrixWorld.determinant()<0,pe=(function(ze,Ct,Nt,Ke,$e){Ct.isScene!==!0&&(Ct=D),J.resetTextureUnits();let Vr=Ct.fog,ho=Ke.isMeshStandardMaterial?Ct.environment:null,ap=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Mt,Ds=(Ke.isMeshStandardMaterial?$:ue).get(Ke.envMap||ho),op=Ke.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,lp=!!Nt.attributes.tangent&&(!!Ke.normalMap||Ke.anisotropy>0),cp=!!Nt.morphAttributes.position,hp=!!Nt.morphAttributes.normal,up=!!Nt.morphAttributes.color,Lc=ln;Ke.toneMapped&&(b!==null&&b.isXRRenderTarget!==!0||(Lc=_.toneMapping));let Ic=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,dp=Ic!==void 0?Ic.length:0,it=H.get(Ke),pp=f.state.lights;if(w===!0&&(N===!0||ze!==L)){let ii=ze===L&&Ke.id===B;Ee.setState(Ke,ze,ii)}let pi=!1;Ke.version===it.__version?it.needsLights&&it.lightsStateVersion!==pp.state.version||it.outputColorSpace!==ap||$e.isBatchedMesh&&it.batching===!1?pi=!0:$e.isBatchedMesh||it.batching!==!0?$e.isInstancedMesh&&it.instancing===!1?pi=!0:$e.isInstancedMesh||it.instancing!==!0?$e.isSkinnedMesh&&it.skinning===!1?pi=!0:$e.isSkinnedMesh||it.skinning!==!0?$e.isInstancedMesh&&it.instancingColor===!0&&$e.instanceColor===null||$e.isInstancedMesh&&it.instancingColor===!1&&$e.instanceColor!==null||it.envMap!==Ds||Ke.fog===!0&&it.fog!==Vr?pi=!0:it.numClippingPlanes===void 0||it.numClippingPlanes===Ee.numPlanes&&it.numIntersection===Ee.numIntersection?(it.vertexAlphas!==op||it.vertexTangents!==lp||it.morphTargets!==cp||it.morphNormals!==hp||it.morphColors!==up||it.toneMapping!==Lc||ae.isWebGL2===!0&&it.morphTargetsCount!==dp)&&(pi=!0):pi=!0:pi=!0:pi=!0:pi=!0:(pi=!0,it.__version=Ke.version);let An=it.currentProgram;pi===!0&&(An=Wt(Ke,Ct,$e));let Dc=!1,zr=!1,uo=!1,Ut=An.getUniforms(),Mn=it.uniforms;if(T.useProgram(An.program)&&(Dc=!0,zr=!0,uo=!0),Ke.id!==B&&(B=Ke.id,zr=!0),Dc||L!==ze){Ut.setValue(te,"projectionMatrix",ze.projectionMatrix),Ut.setValue(te,"viewMatrix",ze.matrixWorldInverse);let ii=Ut.map.cameraPosition;ii!==void 0&&ii.setValue(te,I.setFromMatrixPosition(ze.matrixWorld)),ae.logarithmicDepthBuffer&&Ut.setValue(te,"logDepthBufFC",2/(Math.log(ze.far+1)/Math.LN2)),(Ke.isMeshPhongMaterial||Ke.isMeshToonMaterial||Ke.isMeshLambertMaterial||Ke.isMeshBasicMaterial||Ke.isMeshStandardMaterial||Ke.isShaderMaterial)&&Ut.setValue(te,"isOrthographic",ze.isOrthographicCamera===!0),L!==ze&&(L=ze,zr=!0,uo=!0)}if($e.isSkinnedMesh){Ut.setOptional(te,$e,"bindMatrix"),Ut.setOptional(te,$e,"bindMatrixInverse");let ii=$e.skeleton;ii&&(ae.floatVertexTextures?(ii.boneTexture===null&&ii.computeBoneTexture(),Ut.setValue(te,"boneTexture",ii.boneTexture,J)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$e.isBatchedMesh&&(Ut.setOptional(te,$e,"batchingTexture"),Ut.setValue(te,"batchingTexture",$e._matricesTexture,J));let po=Nt.morphAttributes;(po.position!==void 0||po.normal!==void 0||po.color!==void 0&&ae.isWebGL2===!0)&&ke.update($e,Nt,An),(zr||it.receiveShadow!==$e.receiveShadow)&&(it.receiveShadow=$e.receiveShadow,Ut.setValue(te,"receiveShadow",$e.receiveShadow)),Ke.isMeshGouraudMaterial&&Ke.envMap!==null&&(Mn.envMap.value=Ds,Mn.flipEnvMap.value=Ds.isCubeTexture&&Ds.isRenderTargetTexture===!1?-1:1),zr&&(Ut.setValue(te,"toneMappingExposure",_.toneMappingExposure),it.needsLights&&(mi=uo,(Ai=Mn).ambientLightColor.needsUpdate=mi,Ai.lightProbe.needsUpdate=mi,Ai.directionalLights.needsUpdate=mi,Ai.directionalLightShadows.needsUpdate=mi,Ai.pointLights.needsUpdate=mi,Ai.pointLightShadows.needsUpdate=mi,Ai.spotLights.needsUpdate=mi,Ai.spotLightShadows.needsUpdate=mi,Ai.rectAreaLights.needsUpdate=mi,Ai.hemisphereLights.needsUpdate=mi),Vr&&Ke.fog===!0&&_e.refreshFogUniforms(Mn,Vr),_e.refreshMaterialUniforms(Mn,Ke,Q,xe,K),pr.upload(te,wt(it),Mn,J));var Ai,mi;if(Ke.isShaderMaterial&&Ke.uniformsNeedUpdate===!0&&(pr.upload(te,wt(it),Mn,J),Ke.uniformsNeedUpdate=!1),Ke.isSpriteMaterial&&Ut.setValue(te,"center",$e.center),Ut.setValue(te,"modelViewMatrix",$e.modelViewMatrix),Ut.setValue(te,"normalMatrix",$e.normalMatrix),Ut.setValue(te,"modelMatrix",$e.matrixWorld),Ke.isShaderMaterial||Ke.isRawShaderMaterial){let ii=Ke.uniformsGroups;for(let mo=0,mp=ii.length;mo<mp;mo++)if(ae.isWebGL2){let Oc=ii[mo];Ge.update(Oc,An),Ge.bind(Oc,An)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return An})(C,ie,se,R,G);T.setMaterial(R,he);let O=se.index,ne=1;if(R.wireframe===!0){if(O=ve.getWireframeAttribute(se),O===void 0)return;ne=2}let me=se.drawRange,Te=se.attributes.position,Ve=me.start*ne,at=(me.start+me.count)*ne;ee!==null&&(Ve=Math.max(Ve,ee.start*ne),at=Math.min(at,(ee.start+ee.count)*ne)),O!==null?(Ve=Math.max(Ve,0),at=Math.min(at,O.count)):Te!=null&&(Ve=Math.max(Ve,0),at=Math.min(at,Te.count));let Ye=at-Ve;if(Ye<0||Ye===1/0)return;let ot;Ue.setup(G,R,pe,se,O);let De=Je;if(O!==null&&(ot=de.get(O),De=qe,De.setIndex(ot)),G.isMesh)R.wireframe===!0?(T.setLineWidth(R.wireframeLinewidth*V()),De.setMode(te.LINES)):De.setMode(te.TRIANGLES);else if(G.isLine){let ze=R.linewidth;ze===void 0&&(ze=1),T.setLineWidth(ze*V()),G.isLineSegments?De.setMode(te.LINES):G.isLineLoop?De.setMode(te.LINE_LOOP):De.setMode(te.LINE_STRIP)}else G.isPoints?De.setMode(te.POINTS):G.isSprite&&De.setMode(te.TRIANGLES);if(G.isBatchedMesh)De.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)De.renderInstances(Ve,Ye,G.count);else if(se.isInstancedBufferGeometry){let ze=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ct=Math.min(se.instanceCount,ze);De.renderInstances(Ve,Ye,Ct)}else De.render(Ve,Ye)},this.compile=function(C,ie,se=null){se===null&&(se=C),f=Ae.get(se),f.init(),v.push(f),se.traverseVisible((function(G){G.isLight&&G.layers.test(ie.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))})),C!==se&&C.traverseVisible((function(G){G.isLight&&G.layers.test(ie.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))})),f.setupLights(_._useLegacyLights);let R=new Set;return C.traverse((function(G){let ee=G.material;if(ee)if(Array.isArray(ee))for(let he=0;he<ee.length;he++){let pe=ee[he];_t(pe,se,G),R.add(pe)}else _t(ee,se,G),R.add(ee)})),v.pop(),f=null,R},this.compileAsync=function(C,ie,se=null){let R=this.compile(C,ie,se);return new Promise((G=>{function ee(){R.forEach((function(he){H.get(he).currentProgram.isReady()&&R.delete(he)})),R.size!==0?setTimeout(ee,10):G(C)}re.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)}))};let Pe=null;function Ne(){rt.stop()}function nt(){rt.start()}let rt=new Gu;function dt(C,ie,se,R){if(C.visible===!1)return;if(C.layers.test(ie.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(ie);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||A.intersectsSprite(C)){R&&I.setFromMatrixPosition(C.matrixWorld).applyMatrix4(P);let ee=Me.update(C),he=C.material;he.visible&&g.push(C,ee,he,se,I.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||A.intersectsObject(C))){let ee=Me.update(C),he=C.material;if(R&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),I.copy(C.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),I.copy(ee.boundingSphere.center)),I.applyMatrix4(C.matrixWorld).applyMatrix4(P)),Array.isArray(he)){let pe=ee.groups;for(let O=0,ne=pe.length;O<ne;O++){let me=pe[O],Te=he[me.materialIndex];Te&&Te.visible&&g.push(C,ee,Te,se,I.z,me)}}else he.visible&&g.push(C,ee,he,se,I.z,null)}}let G=C.children;for(let ee=0,he=G.length;ee<he;ee++)dt(G[ee],ie,se,R)}function Ot(C,ie,se,R){let G=C.opaque,ee=C.transmissive,he=C.transparent;f.setupLightsView(se),w===!0&&Ee.setGlobalState(_.clippingPlanes,se),ee.length>0&&(function(pe,O,ne,me){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;let Ve=ae.isWebGL2;K===null&&(K=new Vt(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")?hn:Zt,minFilter:In,samples:Ve?4:0})),_.getDrawingBufferSize(j),Ve?K.setSize(j.x,j.y):K.setSize(Aa(j.x),Aa(j.y));let at=_.getRenderTarget();_.setRenderTarget(K),_.getClearColor(q),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear();let Ye=_.toneMapping;_.toneMapping=ln,kt(pe,ne,me),J.updateMultisampleRenderTarget(K),J.updateRenderTargetMipmap(K);let ot=!1;for(let De=0,ze=O.length;De<ze;De++){let Ct=O[De],Nt=Ct.object,Ke=Ct.geometry,$e=Ct.material,Vr=Ct.group;if($e.side===2&&Nt.layers.test(me.layers)){let ho=$e.side;$e.side=Lt,$e.needsUpdate=!0,Di(Nt,ne,me,Ke,$e,Vr),$e.side=ho,$e.needsUpdate=!0,ot=!0}}ot===!0&&(J.updateMultisampleRenderTarget(K),J.updateRenderTargetMipmap(K)),_.setRenderTarget(at),_.setClearColor(q,k),_.toneMapping=Ye})(G,ee,ie,se),R&&T.viewport(z.copy(R)),G.length>0&&kt(G,ie,se),ee.length>0&&kt(ee,ie,se),he.length>0&&kt(he,ie,se),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function kt(C,ie,se){let R=ie.isScene===!0?ie.overrideMaterial:null;for(let G=0,ee=C.length;G<ee;G++){let he=C[G],pe=he.object,O=he.geometry,ne=R===null?he.material:R,me=he.group;pe.layers.test(se.layers)&&Di(pe,ie,se,O,ne,me)}}function Di(C,ie,se,R,G,ee){C.onBeforeRender(_,ie,se,R,G,ee),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(_,ie,se,R,C,ee),G.transparent===!0&&G.side===2&&G.forceSinglePass===!1?(G.side=Lt,G.needsUpdate=!0,_.renderBufferDirect(se,ie,R,G,C,ee),G.side=ai,G.needsUpdate=!0,_.renderBufferDirect(se,ie,R,G,C,ee),G.side=2):_.renderBufferDirect(se,ie,R,G,C,ee),C.onAfterRender(_,ie,se,R,G,ee)}function Wt(C,ie,se){ie.isScene!==!0&&(ie=D);let R=H.get(C),G=f.state.lights,ee=f.state.shadowsArray,he=G.state.version,pe=ge.getParameters(C,G.state,ee,ie,se),O=ge.getProgramCacheKey(pe),ne=R.programs;R.environment=C.isMeshStandardMaterial?ie.environment:null,R.fog=ie.fog,R.envMap=(C.isMeshStandardMaterial?$:ue).get(C.envMap||R.environment),ne===void 0&&(C.addEventListener("dispose",Dt),ne=new Map,R.programs=ne);let me=ne.get(O);if(me!==void 0){if(R.currentProgram===me&&R.lightsStateVersion===he)return Oi(C,pe),me}else pe.uniforms=ge.getUniforms(C),C.onBuild(se,pe,_),C.onBeforeCompile(pe,_),me=ge.acquireProgram(pe,O),ne.set(O,me),R.uniforms=pe.uniforms;let Te=R.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Te.clippingPlanes=Ee.uniform),Oi(C,pe),R.needsLights=(function(Ve){return Ve.isMeshLambertMaterial||Ve.isMeshToonMaterial||Ve.isMeshPhongMaterial||Ve.isMeshStandardMaterial||Ve.isShadowMaterial||Ve.isShaderMaterial&&Ve.lights===!0})(C),R.lightsStateVersion=he,R.needsLights&&(Te.ambientLightColor.value=G.state.ambient,Te.lightProbe.value=G.state.probe,Te.directionalLights.value=G.state.directional,Te.directionalLightShadows.value=G.state.directionalShadow,Te.spotLights.value=G.state.spot,Te.spotLightShadows.value=G.state.spotShadow,Te.rectAreaLights.value=G.state.rectArea,Te.ltc_1.value=G.state.rectAreaLTC1,Te.ltc_2.value=G.state.rectAreaLTC2,Te.pointLights.value=G.state.point,Te.pointLightShadows.value=G.state.pointShadow,Te.hemisphereLights.value=G.state.hemi,Te.directionalShadowMap.value=G.state.directionalShadowMap,Te.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Te.spotShadowMap.value=G.state.spotShadowMap,Te.spotLightMatrix.value=G.state.spotLightMatrix,Te.spotLightMap.value=G.state.spotLightMap,Te.pointShadowMap.value=G.state.pointShadowMap,Te.pointShadowMatrix.value=G.state.pointShadowMatrix),R.currentProgram=me,R.uniformsList=null,me}function wt(C){if(C.uniformsList===null){let ie=C.currentProgram.getUniforms();C.uniformsList=pr.seqWithValue(ie.seq,C.uniforms)}return C.uniformsList}function Oi(C,ie){let se=H.get(C);se.outputColorSpace=ie.outputColorSpace,se.batching=ie.batching,se.instancing=ie.instancing,se.instancingColor=ie.instancingColor,se.skinning=ie.skinning,se.morphTargets=ie.morphTargets,se.morphNormals=ie.morphNormals,se.morphColors=ie.morphColors,se.morphTargetsCount=ie.morphTargetsCount,se.numClippingPlanes=ie.numClippingPlanes,se.numIntersection=ie.numClipIntersection,se.vertexAlphas=ie.vertexAlphas,se.vertexTangents=ie.vertexTangents,se.toneMapping=ie.toneMapping}rt.setAnimationLoop((function(C){Pe&&Pe(C)})),typeof self<"u"&&rt.setContext(self),this.setAnimationLoop=function(C){Pe=C,He.setAnimationLoop(C),C===null?rt.stop():rt.start()},He.addEventListener("sessionstart",Ne),He.addEventListener("sessionend",nt),this.render=function(C,ie){if(ie!==void 0&&ie.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ie.parent===null&&ie.matrixWorldAutoUpdate===!0&&ie.updateMatrixWorld(),He.enabled===!0&&He.isPresenting===!0&&(He.cameraAutoUpdate===!0&&He.updateCamera(ie),ie=He.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,ie,b),f=Ae.get(C,v.length),f.init(),v.push(f),P.multiplyMatrices(ie.projectionMatrix,ie.matrixWorldInverse),A.setFromProjectionMatrix(P),N=this.localClippingEnabled,w=Ee.init(this.clippingPlanes,N),g=ye.get(C,x.length),g.init(),x.push(g),dt(C,ie,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Y,oe),this.info.render.frame++,w===!0&&Ee.beginShadows();let se=f.state.shadowsArray;if(Be.render(se,C,ie),w===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset(),be.render(g,C),f.setupLights(_._useLegacyLights),ie.isArrayCamera){let R=ie.cameras;for(let G=0,ee=R.length;G<ee;G++){let he=R[G];Ot(g,C,he,he.viewport)}}else Ot(g,C,ie);b!==null&&(J.updateMultisampleRenderTarget(b),J.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(_,C,ie),Ue.resetDefaultState(),B=-1,L=null,v.pop(),f=v.length>0?v[v.length-1]:null,x.pop(),g=x.length>0?x[x.length-1]:null},this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,ie,se){H.get(C.texture).__webglTexture=ie,H.get(C.depthTexture).__webglTexture=se;let R=H.get(C);R.__hasExternalTextures=!0,R.__hasExternalTextures&&(R.__autoAllocateDepthBuffer=se===void 0,R.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),R.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,ie){let se=H.get(C);se.__webglFramebuffer=ie,se.__useDefaultFramebuffer=ie===void 0},this.setRenderTarget=function(C,ie=0,se=0){b=C,E=ie,S=se;let R=!0,G=null,ee=!1,he=!1;if(C){let pe=H.get(C);pe.__useDefaultFramebuffer!==void 0?(T.bindFramebuffer(te.FRAMEBUFFER,null),R=!1):pe.__webglFramebuffer===void 0?J.setupRenderTarget(C):pe.__hasExternalTextures&&J.rebindTextures(C,H.get(C.texture).__webglTexture,H.get(C.depthTexture).__webglTexture);let O=C.texture;(O.isData3DTexture||O.isDataArrayTexture||O.isCompressedArrayTexture)&&(he=!0);let ne=H.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(G=Array.isArray(ne[ie])?ne[ie][se]:ne[ie],ee=!0):G=ae.isWebGL2&&C.samples>0&&J.useMultisampledRTT(C)===!1?H.get(C).__webglMultisampledFramebuffer:Array.isArray(ne)?ne[se]:ne,z.copy(C.viewport),Z.copy(C.scissor),U=C.scissorTest}else z.copy(F).multiplyScalar(Q).floor(),Z.copy(W).multiplyScalar(Q).floor(),U=ce;if(T.bindFramebuffer(te.FRAMEBUFFER,G)&&ae.drawBuffers&&R&&T.drawBuffers(C,G),T.viewport(z),T.scissor(Z),T.setScissorTest(U),ee){let pe=H.get(C.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+ie,pe.__webglTexture,se)}else if(he){let pe=H.get(C.texture),O=ie||0;te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,pe.__webglTexture,se||0,O)}B=-1},this.readRenderTargetPixels=function(C,ie,se,R,G,ee,he){if(!C||!C.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=H.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&he!==void 0&&(pe=pe[he]),pe){T.bindFramebuffer(te.FRAMEBUFFER,pe);try{let O=C.texture,ne=O.format,me=O.type;if(ne!==Yt&&Oe.convert(ne)!==te.getParameter(te.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Te=me===hn&&(re.has("EXT_color_buffer_half_float")||ae.isWebGL2&&re.has("EXT_color_buffer_float"));if(!(me===Zt||Oe.convert(me)===te.getParameter(te.IMPLEMENTATION_COLOR_READ_TYPE)||me===Wi&&(ae.isWebGL2||re.has("OES_texture_float")||re.has("WEBGL_color_buffer_float"))||Te))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ie>=0&&ie<=C.width-R&&se>=0&&se<=C.height-G&&te.readPixels(ie,se,R,G,Oe.convert(ne),Oe.convert(me),ee)}finally{let O=b!==null?H.get(b).__webglFramebuffer:null;T.bindFramebuffer(te.FRAMEBUFFER,O)}}},this.copyFramebufferToTexture=function(C,ie,se=0){let R=Math.pow(2,-se),G=Math.floor(ie.image.width*R),ee=Math.floor(ie.image.height*R);J.setTexture2D(ie,0),te.copyTexSubImage2D(te.TEXTURE_2D,se,0,0,C.x,C.y,G,ee),T.unbindTexture()},this.copyTextureToTexture=function(C,ie,se,R=0){let G=ie.image.width,ee=ie.image.height,he=Oe.convert(se.format),pe=Oe.convert(se.type);J.setTexture2D(se,0),te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,se.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,se.unpackAlignment),ie.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,R,C.x,C.y,G,ee,he,pe,ie.image.data):ie.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,R,C.x,C.y,ie.mipmaps[0].width,ie.mipmaps[0].height,he,ie.mipmaps[0].data):te.texSubImage2D(te.TEXTURE_2D,R,C.x,C.y,he,pe,ie.image),R===0&&se.generateMipmaps&&te.generateMipmap(te.TEXTURE_2D),T.unbindTexture()},this.copyTextureToTexture3D=function(C,ie,se,R,G=0){if(_.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ee=C.max.x-C.min.x+1,he=C.max.y-C.min.y+1,pe=C.max.z-C.min.z+1,O=Oe.convert(R.format),ne=Oe.convert(R.type),me;if(R.isData3DTexture)J.setTexture3D(R,0),me=te.TEXTURE_3D;else{if(!R.isDataArrayTexture&&!R.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");J.setTexture2DArray(R,0),me=te.TEXTURE_2D_ARRAY}te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,R.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,R.unpackAlignment);let Te=te.getParameter(te.UNPACK_ROW_LENGTH),Ve=te.getParameter(te.UNPACK_IMAGE_HEIGHT),at=te.getParameter(te.UNPACK_SKIP_PIXELS),Ye=te.getParameter(te.UNPACK_SKIP_ROWS),ot=te.getParameter(te.UNPACK_SKIP_IMAGES),De=se.isCompressedTexture?se.mipmaps[G]:se.image;te.pixelStorei(te.UNPACK_ROW_LENGTH,De.width),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,De.height),te.pixelStorei(te.UNPACK_SKIP_PIXELS,C.min.x),te.pixelStorei(te.UNPACK_SKIP_ROWS,C.min.y),te.pixelStorei(te.UNPACK_SKIP_IMAGES,C.min.z),se.isDataTexture||se.isData3DTexture?te.texSubImage3D(me,G,ie.x,ie.y,ie.z,ee,he,pe,O,ne,De.data):se.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),te.compressedTexSubImage3D(me,G,ie.x,ie.y,ie.z,ee,he,pe,O,De.data)):te.texSubImage3D(me,G,ie.x,ie.y,ie.z,ee,he,pe,O,ne,De),te.pixelStorei(te.UNPACK_ROW_LENGTH,Te),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Ve),te.pixelStorei(te.UNPACK_SKIP_PIXELS,at),te.pixelStorei(te.UNPACK_SKIP_ROWS,Ye),te.pixelStorei(te.UNPACK_SKIP_IMAGES,ot),G===0&&R.generateMipmaps&&te.generateMipmap(me),T.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?J.setTextureCube(C,0):C.isData3DTexture?J.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?J.setTexture2DArray(C,0):J.setTexture2D(C,0),T.unbindTexture()},this.resetState=function(){E=0,S=0,b=null,T.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _r}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===nc?"display-p3":"srgb",t.unpackColorSpace=st.workingColorSpace===Za?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ct?Ln:Du}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Ln?ct:Mt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},_l=class extends cs{};_l.prototype.isWebGL1Renderer=!0;var Ra=class r{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bi=class extends ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ba=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xt=new y,Pa=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}setX(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ei(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ei(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ei(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ei(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),n=lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=lt(t,this.array),i=lt(i,this.array),n=lt(n,this.array),s=lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new je(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var hv=new y,uv=new y,dv=new y,pv=new fe,mv=new fe,fv=new Ce,gv=new y,vv=new y,_v=new y,xv=new fe,yv=new fe,Av=new fe;var Mv=new y,Sv=new y;var qh=new y,Kh=new et,Jh=new et,yf=new y,Yh=new Ce,na=new y,Wo=new zt,Zh=new Ce,Xo=new yr,br=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nc,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new St),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,na),this.boundingBox.expandByPoint(na)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,na),this.boundingSphere.expandByPoint(na)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(n),e.ray.intersectsSphere(Wo)!==!1&&(Zh.copy(n).invert(),Xo.copy(e.ray).applyMatrix4(Zh),this.boundingBox!==null&&Xo.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,Xo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;Kh.fromBufferAttribute(n.attributes.skinIndex,e),Jh.fromBufferAttribute(n.attributes.skinWeight,e),qh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let a=Jh.getComponent(s);if(a!==0){let o=Kh.getComponent(s);Yh.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(yf.copy(qh).applyMatrix4(Yh),a)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},hs=class extends ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},wr=class extends vt{constructor(e=null,t=1,i=1,n,s,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,n,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qh=new Ce,Af=new Ce,Nn=class r{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ce;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let s=0,a=e.length;s<a;s++){let o=e[s]?e[s].matrixWorld:Af;Qh.multiplyMatrices(o,t[s]),Qh.toArray(i,16*s)}n!==null&&(n.needsUpdate=!0)}clone(){return new r(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new wr(t,e,e,Yt,Wi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let s=e.bones[i],a=t[s];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),a=new hs),this.bones.push(a),this.boneInverses.push(new Ce().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,s=t.length;n<s;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},dn=class extends je{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new Ce,$h=new Ce,ra=[],eu=new St,Mf=new Ce,Kr=new tt,Jr=new zt,wi=class extends tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dn(new Float32Array(16*i),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Mf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new St),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),eu.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,or),Jr.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),e.ray.intersectsSphere(Jr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,or),$h.multiplyMatrices(i,or),Kr.matrixWorld=$h,Kr.raycast(e,ra);for(let a=0,o=ra.length;a<o;a++){let l=ra[a];l.instanceId=s,l.object=this,t.push(l)}ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dn(new Float32Array(3*this.instanceMatrix.count),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var xl=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t){let i=this.pool,n=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];n.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=t}reset(){this.list.length=0,this.index=0}};var Ev=new Ce,Tv=new Ce,bv=new Ce,wv=new Ce,Cv=new Sr,Rv=new St,Bv=new zt,Pv=new y,Lv=new xl,Iv=new tt;var qi=class extends $t{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tu=new y,iu=new y,nu=new Ce,jo=new yr,sa=new zt,pn=class extends ht{constructor(e=new Ze,t=new qi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)tu.fromBufferAttribute(t,n-1),iu.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=tu.distanceTo(iu);e.setAttribute("lineDistance",new Fe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(n),sa.radius+=s,e.ray.intersectsSphere(sa)===!1)return;nu.copy(n).invert(),jo.copy(e.ray).applyMatrix4(nu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new y,h=new y,u=new y,d=new y,p=this.isLineSegments?2:1,m=i.index,g=i.attributes.position;if(m!==null)for(let f=Math.max(0,a.start),x=Math.min(m.count,a.start+a.count)-1;f<x;f+=p){let v=m.getX(f),_=m.getX(f+1);if(c.fromBufferAttribute(g,v),h.fromBufferAttribute(g,_),jo.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let M=e.ray.origin.distanceTo(d);M<e.near||M>e.far||t.push({distance:M,point:u.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}else for(let f=Math.max(0,a.start),x=Math.min(g.count,a.start+a.count)-1;f<x;f+=p){if(c.fromBufferAttribute(g,f),h.fromBufferAttribute(g,f+1),jo.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let v=e.ray.origin.distanceTo(d);v<e.near||v>e.far||t.push({distance:v,point:u.clone().applyMatrix4(this.matrixWorld),index:f,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}},ru=new y,su=new y,Un=class extends pn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,s=t.count;n<s;n+=2)ru.fromBufferAttribute(t,n),su.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+ru.distanceTo(su);e.setAttribute("lineDistance",new Fe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},La=class extends pn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},us=class extends $t{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},au=new Ce,yl=new yr,aa=new zt,oa=new y,Ia=class extends ht{constructor(e=new Ze,t=new us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(n),aa.radius+=s,e.ray.intersectsSphere(aa)===!1)return;au.copy(n).invert(),yl.copy(e.ray).applyMatrix4(au);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null)for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++){let p=c.getX(u);oa.fromBufferAttribute(h,p),ou(oa,p,l,n,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++)oa.fromBufferAttribute(h,u),ou(oa,u,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,s=i.length;n<s;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function ou(r,e,t,i,n,s,a){let o=yl.distanceSqToPoint(r);if(o<t){let l=new y;yl.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Da=class extends vt{constructor(e,t,i,n,s,a,o,l,c){super(e,t,i,n,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),n=0,s=i.length,a;a=t||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(n=Math.floor(l+(c-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){c=n;break}c=n-1}if(n=c,i[n]===a)return n/(s-1);let h=i[n];return(n+(a-h)/(i[n+1]-h))/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let a=this.getPoint(n),o=this.getPoint(s),l=t||(a.isVector2?new fe:new y);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new y,n=[],s=[],a=[],o=new y,l=new Ce;for(let p=0;p<=e;p++){let m=p/e;n[p]=this.getTangentAt(m,new y)}s[0]=new y,a[0]=new y;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],o),a[0].crossVectors(n[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Tt(n[p-1].dot(n[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(n[p],s[p])}if(t===!0){let p=Math.acos(Tt(s[0].dot(s[e]),-1,1));p/=e,n[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(n[m],p*m)),a[m].crossVectors(n[m],s[m])}return{tangents:n,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ds=class extends li{constructor(e=0,t=0,i=1,n=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new fe,n=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(s=a?0:n),this.aClockwise!==!0||a||(s===n?s=-n:s-=n);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Al=class extends ds{constructor(e,t,i,n,s,a){super(e,t,i,i,n,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ac(){let r=0,e=0,t=0,i=0;function n(s,a,o,l){r=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){n(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,n(a,o,d,p)},calc:function(s){let a=s*s;return r+e*s+t*a+i*(a*s)}}}var la=new y,qo=new ac,Ko=new ac,Jo=new ac,Ml=class extends li{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new y){let i=t,n=this.points,s=n.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:h===0&&c===s-1&&(c=s-2,h=1),this.closed||c>0?o=n[(c-1)%s]:(la.subVectors(n[0],n[1]).add(n[0]),o=la);let u=n[c%s],d=n[(c+1)%s];if(this.closed||c+2<s?l=n[(c+2)%s]:(la.subVectors(n[s-1],n[s-2]).add(n[s-1]),l=la),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);g<1e-4&&(g=1),m<1e-4&&(m=g),f<1e-4&&(f=g),qo.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,g,f),Ko.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,g,f),Jo.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,g,f)}else this.curveType==="catmullrom"&&(qo.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),Ko.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),Jo.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(qo.calc(h),Ko.calc(h),Jo.calc(h)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new y().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lu(r,e,t,i,n){let s=.5*(i-e),a=.5*(n-t),o=r*r;return(2*t-2*i+s+a)*(r*o)+(-3*t+3*i-2*s-a)*o+s*r+t}function ts(r,e,t,i){return(function(n,s){let a=1-n;return a*a*s})(r,e)+(function(n,s){return 2*(1-n)*n*s})(r,t)+(function(n,s){return n*n*s})(r,i)}function is(r,e,t,i,n){return(function(s,a){let o=1-s;return o*o*o*a})(r,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(r,t)+(function(s,a){return 3*(1-s)*s*s*a})(r,i)+(function(s,a){return s*s*s*a})(r,n)}var Oa=class extends li{constructor(e=new fe,t=new fe,i=new fe,n=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new fe){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(is(e,n.x,s.x,a.x,o.x),is(e,n.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends li{constructor(e=new y,t=new y,i=new y,n=new y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new y){let i=t,n=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(is(e,n.x,s.x,a.x,o.x),is(e,n.y,s.y,a.y,o.y),is(e,n.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Na=class extends li{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends li{constructor(e=new y,t=new y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new y){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends li{constructor(e=new fe,t=new fe,i=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new fe){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(ts(e,n.x,s.x,a.x),ts(e,n.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends li{constructor(e=new y,t=new y,i=new y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new y){let i=t,n=this.v0,s=this.v1,a=this.v2;return i.set(ts(e,n.x,s.x,a.x),ts(e,n.y,s.y,a.y),ts(e,n.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let i=t,n=this.points,s=(n.length-1)*e,a=Math.floor(s),o=s-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(lu(o,l.x,c.x,h.x,u.x),lu(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new fe().fromArray(n))}return this}},Ga=Object.freeze({__proto__:null,ArcCurve:Al,CatmullRomCurve3:Ml,CubicBezierCurve:Oa,CubicBezierCurve3:Sl,EllipseCurve:ds,LineCurve:Na,LineCurve3:El,QuadraticBezierCurve:Ua,QuadraticBezierCurve3:Fa,SplineCurve:Ha}),Tl=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ga[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),s=0;for(;s<n.length;){if(n[s]>=i){let a=n[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,s=this.curves;n<s.length;n++){let a=s[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new Ga[n.type]().fromJSON(n))}return this}},ps=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Na(this.currentPoint.clone(),new fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let s=new Ua(this.currentPoint.clone(),new fe(e,t),new fe(i,n));return this.curves.push(s),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,s,a){let o=new Oa(this.currentPoint.clone(),new fe(e,t),new fe(i,n),new fe(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ha(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,s,a),this}absarc(e,t,i,n,s,a){return this.absellipse(e,t,i,i,n,s,a),this}ellipse(e,t,i,n,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,n,s,a,o,l),this}absellipse(e,t,i,n,s,a,o,l){let c=new ds(e,t,i,n,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Va=class r extends Ze{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Tt(n,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],h=1/t,u=new y,d=new fe,p=new y,m=new y,g=new y,f=0,x=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=1*x,p.y=-f,p.z=0*x,g.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:f=e[v+1].x-e[v].x,x=e[v+1].y-e[v].y,p.x=1*x,p.y=-f,p.z=0*x,m.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),l.push(p.x,p.y,p.z),g.copy(m)}for(let v=0;v<=t;v++){let _=i+v*h*n,M=Math.sin(_),E=Math.cos(_);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*E,a.push(u.x,u.y,u.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let b=l[3*S+0]*M,B=l[3*S+1],L=l[3*S+0]*E;c.push(b,B,L)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let M=_+v*e.length,E=M,S=M+e.length,b=M+e.length+1,B=M+1;s.push(E,S,B),s.push(b,B,S)}this.setIndex(s),this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.points,e.segments,e.phiStart,e.phiLength)}},bl=class r extends Va{constructor(e=1,t=1,i=4,n=8){let s=new ps;s.absarc(0,-t/2,e,1.5*Math.PI,0),s.absarc(0,t/2,e,0,.5*Math.PI),super(s.getPoints(i),n),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:n}}static fromJSON(e){return new r(e.radius,e.length,e.capSegments,e.radialSegments)}},wl=class r extends Ze{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let s=[],a=[],o=[],l=[],c=new y,h=new fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fn=class r extends Ze{constructor(e=1,t=1,i=1,n=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=0,g=[],f=i/2,x=0;function v(_){let M=m,E=new fe,S=new y,b=0,B=_===!0?e:t,L=_===!0?1:-1;for(let Z=1;Z<=n;Z++)u.push(0,f*L,0),d.push(0,L,0),p.push(.5,.5),m++;let z=m;for(let Z=0;Z<=n;Z++){let U=Z/n*l+o,q=Math.cos(U),k=Math.sin(U);S.x=B*k,S.y=f*L,S.z=B*q,u.push(S.x,S.y,S.z),d.push(0,L,0),E.x=.5*q+.5,E.y=.5*k*L+.5,p.push(E.x,E.y),m++}for(let Z=0;Z<n;Z++){let U=M+Z,q=z+Z;_===!0?h.push(q,q+1,U):h.push(q+1,q,U),b+=3}c.addGroup(x,b,_===!0?1:2),x+=b}(function(){let _=new y,M=new y,E=0,S=(t-e)/i;for(let b=0;b<=s;b++){let B=[],L=b/s,z=L*(t-e)+e;for(let Z=0;Z<=n;Z++){let U=Z/n,q=U*l+o,k=Math.sin(q),le=Math.cos(q);M.x=z*k,M.y=-L*i+f,M.z=z*le,u.push(M.x,M.y,M.z),_.set(k,S,le).normalize(),d.push(_.x,_.y,_.z),p.push(U,1-L),B.push(m++)}g.push(B)}for(let b=0;b<n;b++)for(let B=0;B<s;B++){let L=g[B][b],z=g[B+1][b],Z=g[B+1][b+1],U=g[B][b+1];h.push(L,z,U),h.push(z,Z,U),E+=6}c.addGroup(x,E,0),x+=E})(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cl=class r extends Fn{constructor(e=1,t=1,i=32,n=1,s=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hn=class r extends Ze{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let s=[],a=[];function o(d,p,m,g){let f=g+1,x=[];for(let v=0;v<=f;v++){x[v]=[];let _=d.clone().lerp(m,v/f),M=p.clone().lerp(m,v/f),E=f-v;for(let S=0;S<=E;S++)x[v][S]=S===0&&v===f?_:_.clone().lerp(M,S/E)}for(let v=0;v<f;v++)for(let _=0;_<2*(f-v)-1;_++){let M=Math.floor(_/2);_%2==0?(l(x[v][M+1]),l(x[v+1][M]),l(x[v][M])):(l(x[v][M+1]),l(x[v+1][M+1]),l(x[v+1][M]))}}function l(d){s.push(d.x,d.y,d.z)}function c(d,p){let m=3*d;p.x=e[m+0],p.y=e[m+1],p.z=e[m+2]}function h(d,p,m,g){g<0&&d.x===1&&(a[p]=d.x-1),m.x===0&&m.z===0&&(a[p]=g/2/Math.PI+.5)}function u(d){return Math.atan2(d.z,-d.x)}(function(d){let p=new y,m=new y,g=new y;for(let f=0;f<t.length;f+=3)c(t[f+0],p),c(t[f+1],m),c(t[f+2],g),o(p,m,g,d)})(n),(function(d){let p=new y;for(let m=0;m<s.length;m+=3)p.x=s[m+0],p.y=s[m+1],p.z=s[m+2],p.normalize().multiplyScalar(d),s[m+0]=p.x,s[m+1]=p.y,s[m+2]=p.z})(i),(function(){let d=new y;for(let m=0;m<s.length;m+=3){d.x=s[m+0],d.y=s[m+1],d.z=s[m+2];let g=u(d)/2/Math.PI+.5,f=(p=d,Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))/Math.PI+.5);a.push(g,1-f)}var p;(function(){let m=new y,g=new y,f=new y,x=new y,v=new fe,_=new fe,M=new fe;for(let E=0,S=0;E<s.length;E+=9,S+=6){m.set(s[E+0],s[E+1],s[E+2]),g.set(s[E+3],s[E+4],s[E+5]),f.set(s[E+6],s[E+7],s[E+8]),v.set(a[S+0],a[S+1]),_.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),x.copy(m).add(g).add(f).divideScalar(3);let b=u(x);h(v,S+0,m,b),h(_,S+2,g,b),h(M,S+4,f,b)}})(),(function(){for(let m=0;m<a.length;m+=6){let g=a[m+0],f=a[m+2],x=a[m+4],v=Math.max(g,f,x),_=Math.min(g,f,x);v>.9&&_<.1&&(g<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),x<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(s.slice(),3)),this.setAttribute("uv",new Fe(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.vertices,e.indices,e.radius,e.details)}},Rl=class r extends Hn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},ca=new y,ha=new y,Yo=new y,ua=new Rn,Bl=class extends Ze{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),s=Math.cos(ur*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:g,b:f,c:x}=ua;if(g.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),x.fromBufferAttribute(o,c[2]),ua.getNormal(Yo),u[0]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,u[1]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,u[2]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let v=0;v<3;v++){let _=(v+1)%3,M=u[v],E=u[_],S=ua[h[v]],b=ua[h[_]],B=`${M}_${E}`,L=`${E}_${M}`;L in d&&d[L]?(Yo.dot(d[L].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(b.x,b.y,b.z)),d[L]=null):B in d||(d[B]={index0:c[v],index1:c[_],normal:Yo.clone()})}}for(let m in d)if(d[m]){let{index0:g,index1:f}=d[m];ca.fromBufferAttribute(o,g),ha.fromBufferAttribute(o,f),p.push(ca.x,ca.y,ca.z),p.push(ha.x,ha.y,ha.z)}this.setAttribute("position",new Fe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},za=class extends ps{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new ps().fromJSON(n))}return this}},Sf=function(r,e,t=2){let i=e&&e.length,n=i?e[0]*t:r.length,s=cu(r,0,n,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,p;if(i&&(s=(function(m,g,f,x){let v=[],_,M,E,S,b;for(_=0,M=g.length;_<M;_++)E=g[_]*x,S=_<M-1?g[_+1]*x:m.length,b=cu(m,E,S,x,!1),b===b.next&&(b.steiner=!0),v.push(Pf(b));for(v.sort(Cf),_=0;_<v.length;_++)f=Rf(v[_],f);return f})(r,e,s,t)),r.length>80*t){o=c=r[0],l=h=r[1];for(let m=t;m<n;m+=t)u=r[m],d=r[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return ms(s,a,t,o,l,p,0),a};function cu(r,e,t,i,n){let s,a;if(n===(function(o,l,c,h){let u=0;for(let d=l,p=c-h;d<c;d+=h)u+=(o[p]-o[d])*(o[d+1]+o[p+1]),p=d;return u})(r,e,t,i)>0)for(s=e;s<t;s+=i)a=hu(s,r[s],r[s+1],a);else for(s=t-i;s>=e;s-=i)a=hu(s,r[s],r[s+1],a);return a&&eo(a,a.next)&&(gs(a),a=a.next),a}function Gn(r,e){if(!r)return r;e||(e=r);let t,i=r;do if(t=!1,i.steiner||!eo(i,i.next)&&gt(i.prev,i,i.next)!==0)i=i.next;else{if(gs(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function ms(r,e,t,i,n,s,a){if(!r)return;!a&&s&&(function(h,u,d,p){let m=h;do m.z===0&&(m.z=Pl(m.x,m.y,u,d,p)),m.prevZ=m.prev,m.nextZ=m.next,m=m.next;while(m!==h);m.prevZ.nextZ=null,m.prevZ=null,(function(g){let f,x,v,_,M,E,S,b,B=1;do{for(x=g,g=null,M=null,E=0;x;){for(E++,v=x,S=0,f=0;f<B&&(S++,v=v.nextZ,v);f++);for(b=B;S>0||b>0&&v;)S!==0&&(b===0||!v||x.z<=v.z)?(_=x,x=x.nextZ,S--):(_=v,v=v.nextZ,b--),M?M.nextZ=_:g=_,_.prevZ=M,M=_;x=v}M.nextZ=null,B*=2}while(E>1)})(m)})(r,i,n,s);let o,l,c=r;for(;r.prev!==r.next;)if(o=r.prev,l=r.next,s?Tf(r,i,n,s):Ef(r))e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),gs(r),r=l.next,c=l.next;else if((r=l)===c){a?a===1?ms(r=bf(Gn(r),e,t),e,t,i,n,s,2):a===2&&wf(r,e,t,i,n,s):ms(Gn(r),e,t,i,n,s,1);break}}function Ef(r){let e=r.prev,t=r,i=r.next;if(gt(e,t,i)>=0)return!1;let n=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=n<s?n<a?n:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=n>s?n>a?n:a:s>a?s:a,p=o>l?o>c?o:c:l>c?l:c,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&hr(n,o,s,l,a,c,m.x,m.y)&&gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tf(r,e,t,i){let n=r.prev,s=r,a=r.next;if(gt(n,s,a)>=0)return!1;let o=n.x,l=s.x,c=a.x,h=n.y,u=s.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,g=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,x=Pl(p,m,e,t,i),v=Pl(g,f,e,t,i),_=r.prevZ,M=r.nextZ;for(;_&&_.z>=x&&M&&M.z<=v;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==n&&_!==a&&hr(o,h,l,u,c,d,_.x,_.y)&&gt(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=g&&M.y>=m&&M.y<=f&&M!==n&&M!==a&&hr(o,h,l,u,c,d,M.x,M.y)&&gt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=x;){if(_.x>=p&&_.x<=g&&_.y>=m&&_.y<=f&&_!==n&&_!==a&&hr(o,h,l,u,c,d,_.x,_.y)&&gt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=g&&M.y>=m&&M.y<=f&&M!==n&&M!==a&&hr(o,h,l,u,c,d,M.x,M.y)&&gt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function bf(r,e,t){let i=r;do{let n=i.prev,s=i.next.next;!eo(n,s)&&ju(n,i,i.next,s)&&fs(n,s)&&fs(s,n)&&(e.push(n.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),gs(i),gs(i.next),i=r=s),i=i.next}while(i!==r);return Gn(i)}function wf(r,e,t,i,n,s){let a=r;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Lf(a,o)){let l=qu(a,o);return a=Gn(a,a.next),l=Gn(l,l.next),ms(a,e,t,i,n,s,0),void ms(l,e,t,i,n,s,0)}o=o.next}a=a.next}while(a!==r)}function Cf(r,e){return r.x-e.x}function Rf(r,e){let t=(function(n,s){let a,o=s,l=-1/0,c=n.x,h=n.y;do{if(h<=o.y&&h>=o.next.y&&o.next.y!==o.y){let f=o.x+(h-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(f<=c&&f>l&&(l=f,a=o.x<o.next.x?o:o.next,f===c))return a}o=o.next}while(o!==s);if(!a)return null;let u=a,d=a.x,p=a.y,m,g=1/0;o=a;do c>=o.x&&o.x>=d&&c!==o.x&&hr(h<p?c:l,h,d,p,h<p?l:c,h,o.x,o.y)&&(m=Math.abs(h-o.y)/(c-o.x),fs(o,n)&&(m<g||m===g&&(o.x>a.x||o.x===a.x&&Bf(a,o)))&&(a=o,g=m)),o=o.next;while(o!==u);return a})(r,e);if(!t)return e;let i=qu(t,r);return Gn(i,i.next),Gn(t,t.next)}function Bf(r,e){return gt(r.prev,r,e.prev)<0&&gt(e.next,r,r.next)<0}function Pl(r,e,t,i,n){return(r=1431655765&((r=858993459&((r=252645135&((r=16711935&((r=(r-t)*n|0)|r<<8))|r<<4))|r<<2))|r<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Pf(r){let e=r,t=r;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==r);return t}function hr(r,e,t,i,n,s,a,o){return(n-a)*(e-o)>=(r-a)*(s-o)&&(r-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(n-a)*(i-o)}function Lf(r,e){return r.next.i!==e.i&&r.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&ju(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(r,e)&&(fs(r,e)&&fs(e,r)&&(function(t,i){let n=t,s=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(s=!s),n=n.next;while(n!==t);return s})(r,e)&&(gt(r.prev,r,e.prev)||gt(r,e.prev,e))||eo(r,e)&&gt(r.prev,r,r.next)>0&&gt(e.prev,e,e.next)>0)}function gt(r,e,t){return(e.y-r.y)*(t.x-e.x)-(e.x-r.x)*(t.y-e.y)}function eo(r,e){return r.x===e.x&&r.y===e.y}function ju(r,e,t,i){let n=pa(gt(r,e,t)),s=pa(gt(r,e,i)),a=pa(gt(t,i,r)),o=pa(gt(t,i,e));return n!==s&&a!==o||!(n!==0||!da(r,t,e))||!(s!==0||!da(r,i,e))||!(a!==0||!da(t,r,i))||!(o!==0||!da(t,e,i))}function da(r,e,t){return e.x<=Math.max(r.x,t.x)&&e.x>=Math.min(r.x,t.x)&&e.y<=Math.max(r.y,t.y)&&e.y>=Math.min(r.y,t.y)}function pa(r){return r>0?1:r<0?-1:0}function fs(r,e){return gt(r.prev,r,r.next)<0?gt(r,e,r.next)>=0&&gt(r,r.prev,e)>=0:gt(r,e,r.prev)<0||gt(r,r.next,e)<0}function qu(r,e){let t=new Ll(r.i,r.x,r.y),i=new Ll(e.i,e.x,e.y),n=r.next,s=e.prev;return r.next=e,e.prev=r,t.next=n,n.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function hu(r,e,t,i){let n=new Ll(r,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function gs(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Ll(r,e,t){this.i=r,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var cn=class r{static area(e){let t=e.length,i=0;for(let n=t-1,s=0;s<t;n=s++)i+=e[n].x*e[s].y-e[s].x*e[n].y;return .5*i}static isClockWise(e){return r.area(e)<0}static triangulateShape(e,t){let i=[],n=[],s=[];uu(e),du(i,e);let a=e.length;t.forEach(uu);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,du(i,t[l]);let o=Sf(i,n);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function uu(r){let e=r.length;e>2&&r[e-1].equals(r[0])&&r.pop()}function du(r,e){for(let t=0;t<e.length;t++)r.push(e[t].x),r.push(e[t].y)}var Il=class r extends Ze{constructor(e=new za([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:If,_,M,E,S,b,B=!1;x&&(_=x.getSpacedPoints(h),B=!0,d=!1,M=x.computeFrenetFrames(h,!1),E=new y,S=new y,b=new y),d||(f=0,p=0,m=0,g=0);let L=o.extractPoints(c),z=L.shape,Z=L.holes;if(!cn.isClockWise(z)){z=z.reverse();for(let I=0,D=Z.length;I<D;I++){let V=Z[I];cn.isClockWise(V)&&(Z[I]=V.reverse())}}let U=cn.triangulateShape(z,Z),q=z;for(let I=0,D=Z.length;I<D;I++){let V=Z[I];z=z.concat(V)}function k(I,D,V){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(D,V)}let le=z.length,xe=U.length;function Q(I,D,V){let re,ae,T,X=I.x-D.x,H=I.y-D.y,J=V.x-I.x,ue=V.y-I.y,$=X*X+H*H,de=X*ue-H*J;if(Math.abs(de)>Number.EPSILON){let ve=Math.sqrt($),Me=Math.sqrt(J*J+ue*ue),ge=D.x-H/ve,_e=D.y+X/ve,ye=((V.x-ue/Me-ge)*ue-(V.y+J/Me-_e)*J)/(X*ue-H*J);re=ge+X*ye-I.x,ae=_e+H*ye-I.y;let Ae=re*re+ae*ae;if(Ae<=2)return new fe(re,ae);T=Math.sqrt(Ae/2)}else{let ve=!1;X>Number.EPSILON?J>Number.EPSILON&&(ve=!0):X<-Number.EPSILON?J<-Number.EPSILON&&(ve=!0):Math.sign(H)===Math.sign(ue)&&(ve=!0),ve?(re=-H,ae=X,T=Math.sqrt($)):(re=X,ae=H,T=Math.sqrt($/2))}return new fe(re/T,ae/T)}let Y=[];for(let I=0,D=q.length,V=D-1,re=I+1;I<D;I++,V++,re++)V===D&&(V=0),re===D&&(re=0),Y[I]=Q(q[I],q[V],q[re]);let oe=[],F,W=Y.concat();for(let I=0,D=Z.length;I<D;I++){let V=Z[I];F=[];for(let re=0,ae=V.length,T=ae-1,X=re+1;re<ae;re++,T++,X++)T===ae&&(T=0),X===ae&&(X=0),F[re]=Q(V[re],V[T],V[X]);oe.push(F),W=W.concat(F)}for(let I=0;I<f;I++){let D=I/f,V=p*Math.cos(D*Math.PI/2),re=m*Math.sin(D*Math.PI/2)+g;for(let ae=0,T=q.length;ae<T;ae++){let X=k(q[ae],Y[ae],re);w(X.x,X.y,-V)}for(let ae=0,T=Z.length;ae<T;ae++){let X=Z[ae];F=oe[ae];for(let H=0,J=X.length;H<J;H++){let ue=k(X[H],F[H],re);w(ue.x,ue.y,-V)}}}let ce=m+g;for(let I=0;I<le;I++){let D=d?k(z[I],W[I],ce):z[I];B?(S.copy(M.normals[0]).multiplyScalar(D.x),E.copy(M.binormals[0]).multiplyScalar(D.y),b.copy(_[0]).add(S).add(E),w(b.x,b.y,b.z)):w(D.x,D.y,0)}for(let I=1;I<=h;I++)for(let D=0;D<le;D++){let V=d?k(z[D],W[D],ce):z[D];B?(S.copy(M.normals[I]).multiplyScalar(V.x),E.copy(M.binormals[I]).multiplyScalar(V.y),b.copy(_[I]).add(S).add(E),w(b.x,b.y,b.z)):w(V.x,V.y,u/h*I)}for(let I=f-1;I>=0;I--){let D=I/f,V=p*Math.cos(D*Math.PI/2),re=m*Math.sin(D*Math.PI/2)+g;for(let ae=0,T=q.length;ae<T;ae++){let X=k(q[ae],Y[ae],re);w(X.x,X.y,u+V)}for(let ae=0,T=Z.length;ae<T;ae++){let X=Z[ae];F=oe[ae];for(let H=0,J=X.length;H<J;H++){let ue=k(X[H],F[H],re);B?w(ue.x,ue.y+_[h-1].y,_[h-1].x+V):w(ue.x,ue.y,u+V)}}}function A(I,D){let V=I.length;for(;--V>=0;){let re=V,ae=V-1;ae<0&&(ae=I.length-1);for(let T=0,X=h+2*f;T<X;T++){let H=le*T,J=le*(T+1);K(D+re+H,D+ae+H,D+ae+J,D+re+J)}}}function w(I,D,V){l.push(I),l.push(D),l.push(V)}function N(I,D,V){P(I),P(D),P(V);let re=n.length/3,ae=v.generateTopUV(i,n,re-3,re-2,re-1);j(ae[0]),j(ae[1]),j(ae[2])}function K(I,D,V,re){P(I),P(D),P(re),P(D),P(V),P(re);let ae=n.length/3,T=v.generateSideWallUV(i,n,ae-6,ae-3,ae-2,ae-1);j(T[0]),j(T[1]),j(T[3]),j(T[1]),j(T[2]),j(T[3])}function P(I){n.push(l[3*I+0]),n.push(l[3*I+1]),n.push(l[3*I+2])}function j(I){s.push(I.x),s.push(I.y)}(function(){let I=n.length/3;if(d){let D=0,V=le*D;for(let re=0;re<xe;re++){let ae=U[re];N(ae[2]+V,ae[1]+V,ae[0]+V)}D=h+2*f,V=le*D;for(let re=0;re<xe;re++){let ae=U[re];N(ae[0]+V,ae[1]+V,ae[2]+V)}}else{for(let D=0;D<xe;D++){let V=U[D];N(V[2],V[1],V[0])}for(let D=0;D<xe;D++){let V=U[D];N(V[0]+le*h,V[1]+le*h,V[2]+le*h)}}i.addGroup(I,n.length/3-I,0)})(),(function(){let I=n.length/3,D=0;A(q,D),D+=q.length;for(let V=0,re=Z.length;V<re;V++){let ae=Z[V];A(ae,D),D+=ae.length}i.addGroup(I,n.length/3-I,1)})()}this.setAttribute("position",new Fe(n,3)),this.setAttribute("uv",new Fe(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let s=0,a=t.length;s<a;s++){let o=t[s];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new Ga[n.type]().fromJSON(n)),new r(i,e.options)}},If={generateTopUV:function(r,e,t,i,n){let s=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],c=e[3*n],h=e[3*n+1];return[new fe(s,a),new fe(o,l),new fe(c,h)]},generateSideWallUV:function(r,e,t,i,n,s){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*i],h=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],m=e[3*n+2],g=e[3*s],f=e[3*s+1],x=e[3*s+2];return Math.abs(o-h)<Math.abs(a-c)?[new fe(a,1-l),new fe(c,1-u),new fe(d,1-m),new fe(g,1-x)]:[new fe(o,1-l),new fe(h,1-u),new fe(p,1-m),new fe(f,1-x)]}},Dl=class r extends Hn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Ol=class r extends Hn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},vs=class r extends Ze{constructor(e=.5,t=1,i=32,n=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new y,m=new fe;for(let g=0;g<=n;g++){for(let f=0;f<=i;f++){let x=s+f/i*a;p.x=u*Math.cos(x),p.y=u*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let g=0;g<n;g++){let f=g*(i+1);for(let x=0;x<i;x++){let v=x+f,_=v,M=v+i+1,E=v+i+2,S=v+1;o.push(_,M,S),o.push(M,E,S)}}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Nl=class r extends Ze{constructor(e=new za([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=n.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;cn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,x=m.length;f<x;f++){let v=m[f];cn.isClockWise(v)===!0&&(m[f]=v.reverse())}let g=cn.triangulateShape(p,m);for(let f=0,x=m.length;f<x;f++){let v=m[f];p=p.concat(v)}for(let f=0,x=p.length;f<x;f++){let v=p[f];n.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let f=0,x=g.length;f<x;f++){let v=g[f],_=v[0]+u,M=v[1]+u,E=v[2]+u;i.push(_,M,E),l+=3}}this.setIndex(i),this.setAttribute("position",new Fe(n,3)),this.setAttribute("normal",new Fe(s,3)),this.setAttribute("uv",new Fe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,s=t.length;n<s;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,s=e.shapes.length;n<s;n++){let a=t[e.shapes[n]];i.push(a)}return new r(i,e.curveSegments)}},_s=class r extends Ze{constructor(e=1,t=32,i=16,n=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new y,d=new y,p=[],m=[],g=[],f=[];for(let x=0;x<=i;x++){let v=[],_=x/i,M=0;x===0&&a===0?M=.5/t:x===i&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let S=E/t;u.x=-e*Math.cos(n+S*s)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(n+S*s)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),f.push(S+M,1-_),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<t;v++){let _=h[x][v+1],M=h[x][v],E=h[x+1][v],S=h[x+1][v+1];(x!==0||a>0)&&p.push(_,M,S),(x!==i-1||l<Math.PI)&&p.push(M,E,S)}this.setIndex(p),this.setAttribute("position",new Fe(m,3)),this.setAttribute("normal",new Fe(g,3)),this.setAttribute("uv",new Fe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ul=class r extends Hn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new r(e.radius,e.detail)}},Fl=class r extends Ze{constructor(e=1,t=.4,i=12,n=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:s},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new y,u=new y,d=new y;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let g=m/n*s,f=p/i*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(g),u.y=(e+t*Math.cos(f))*Math.sin(g),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let g=(n+1)*p+m-1,f=(n+1)*(p-1)+m-1,x=(n+1)*(p-1)+m,v=(n+1)*p+m;a.push(g,f,v),a.push(f,x,v)}this.setIndex(a),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Hl=class r extends Ze{constructor(e=1,t=.4,i=64,n=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:s,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],u=new y,d=new y,p=new y,m=new y,g=new y,f=new y,x=new y;for(let _=0;_<=i;++_){let M=_/i*s*Math.PI*2;v(M,s,a,e,p),v(M+.01,s,a,e,m),f.subVectors(m,p),x.addVectors(m,p),g.crossVectors(f,x),x.crossVectors(g,f),g.normalize(),x.normalize();for(let E=0;E<=n;++E){let S=E/n*Math.PI*2,b=-t*Math.cos(S),B=t*Math.sin(S);u.x=p.x+(b*x.x+B*g.x),u.y=p.y+(b*x.y+B*g.y),u.z=p.z+(b*x.z+B*g.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(_/i),h.push(E/n)}}for(let _=1;_<=i;_++)for(let M=1;M<=n;M++){let E=(n+1)*(_-1)+(M-1),S=(n+1)*_+(M-1),b=(n+1)*_+M,B=(n+1)*(_-1)+M;o.push(E,S,B),o.push(S,b,B)}function v(_,M,E,S,b){let B=Math.cos(_),L=Math.sin(_),z=E/M*_,Z=Math.cos(z);b.x=S*(2+Z)*.5*B,b.y=S*(2+Z)*L*.5,b.z=S*Math.sin(z)*.5}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Gl=class r extends Ze{constructor(e=new Fa(new y(-1,-1,0),new y(-1,1,0),new y(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new y,l=new y,c=new fe,h=new y,u=[],d=[],p=[],m=[];function g(f){h=e.getPointAt(f/t,h);let x=a.normals[f],v=a.binormals[f];for(let _=0;_<=n;_++){let M=_/n*Math.PI*2,E=Math.sin(M),S=-Math.cos(M);l.x=S*x.x+E*v.x,l.y=S*x.y+E*v.y,l.z=S*x.z+E*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)g(f);g(s===!1?t:0),(function(){for(let f=0;f<=t;f++)for(let x=0;x<=n;x++)c.x=f/t,c.y=x/n,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=t;f++)for(let x=1;x<=n;x++){let v=(n+1)*(f-1)+(x-1),_=(n+1)*f+(x-1),M=(n+1)*f+x,E=(n+1)*(f-1)+x;m.push(v,_,E),m.push(_,M,E)}})()})(),this.setIndex(m),this.setAttribute("position",new Fe(u,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new Ga[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Vl=class extends Ze{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new y,s=new y;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let g=0;g<3;g++){let f=o.getX(p+g),x=o.getX(p+(g+1)%3);n.fromBufferAttribute(a,f),s.fromBufferAttribute(a,x),pu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;n.fromBufferAttribute(a,h),s.fromBufferAttribute(a,u),pu(n,s,i)===!0&&(t.push(n.x,n.y,n.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Fe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function pu(r,e,t){let i=`${r.x},${r.y},${r.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${r.x},${r.y},${r.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Dv=Object.freeze({__proto__:null,BoxGeometry:Ar,CapsuleGeometry:bl,CircleGeometry:wl,ConeGeometry:Cl,CylinderGeometry:Fn,DodecahedronGeometry:Rl,EdgesGeometry:Bl,ExtrudeGeometry:Il,IcosahedronGeometry:Dl,LatheGeometry:Va,OctahedronGeometry:Ol,PlaneGeometry:oi,PolyhedronGeometry:Hn,RingGeometry:vs,ShapeGeometry:Nl,SphereGeometry:_s,TetrahedronGeometry:Ul,TorusGeometry:Fl,TorusKnotGeometry:Hl,TubeGeometry:Gl,WireframeGeometry:Vl});var ti=class extends $t{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ci=class extends ti{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ma(r,e,t){return!r||!t&&r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Df(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function Of(r){let e=r.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort((function(i,n){return r[i]-r[n]})),t}function mu(r,e,t){let i=r.length,n=new r.constructor(i);for(let s=0,a=0;a!==i;++s){let o=t[s]*e;for(let l=0;l!==e;++l)n[a++]=r[o+l]}return n}function Ku(r,e,t,i){let n=1,s=r[0];for(;s!==void 0&&s[i]===void 0;)s=r[n++];if(s===void 0)return;let a=s[i];if(a!==void 0)if(Array.isArray(a))do a=s[i],a!==void 0&&(e.push(s.time),t.push.apply(t,a)),s=r[n++];while(s!==void 0);else if(a.toArray!==void 0)do a=s[i],a!==void 0&&(e.push(s.time),a.toArray(t,t.length)),s=r[n++];while(s!==void 0);else do a=s[i],a!==void 0&&(e.push(s.time),t.push(a)),s=r[n++];while(s!==void 0)}var mn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];e:{t:{let a;i:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=n,n=t[++i],e<n)break t}a=t.length;break i}if(e>=s)break e;{let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break t}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let a=0;a!==n;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends mn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lr,endingEnd:lr}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,a=e+1,o=n[s],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case cr:s=e,o=2*t-i;break;case ga:s=n.length-2,o=t+n[s]-n[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cr:a=e,l=2*i-t;break;case ga:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let c=.5*(i-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-t)/(n-t),g=m*m,f=g*m,x=-d*f+2*d*g-d*m,v=(1+d)*f+(-1.5-2*d)*g+(-.5+d)*m+1,_=(-1-p)*f+(1.5+p)*g+.5*m,M=p*f-p*g;for(let E=0;E!==o;++E)s[E]=x*a[h+E]+v*a[c+E]+_*a[l+E]+M*a[u+E];return s}},ka=class extends mn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(n-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},kl=class extends mn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},si=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case Dn:t=this.InterpolantFactoryMethodLinear;break;case Ao:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Dn;case this.InterpolantFactoryMethodSmooth:return Ao}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,s=0,a=n-1;for(;s!==n&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==n){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Df(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ao,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(n)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[h+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};si.prototype.TimeBufferType=Float32Array,si.prototype.ValueBufferType=Float32Array,si.prototype.DefaultInterpolation=Dn;var sn=class extends si{};sn.prototype.ValueTypeName="bool",sn.prototype.ValueBufferType=Array,sn.prototype.DefaultInterpolation=vr,sn.prototype.InterpolantFactoryMethodLinear=void 0,sn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends si{};Wa.prototype.ValueTypeName="color";var Ki=class extends si{};Ki.prototype.ValueTypeName="number";var Wl=class extends mn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),c=e*o;for(let h=c+o;c!==h;c+=4)Re.slerpFlat(s,0,a,c-o,a,c,l);return s}},Qt=class extends si{InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}};Qt.prototype.ValueTypeName="quaternion",Qt.prototype.DefaultInterpolation=Dn,Qt.prototype.InterpolantFactoryMethodSmooth=void 0;var an=class extends si{};an.prototype.ValueTypeName="string",an.prototype.ValueBufferType=Array,an.prototype.DefaultInterpolation=vr,an.prototype.InterpolantFactoryMethodLinear=void 0,an.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends si{};Ji.prototype.ValueTypeName="vector";var Ci=class{constructor(e,t=-1,i,n=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=ri(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Nf(i[a]).scale(n));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,a=i.length;s!==a;++s)t.push(si.toJSON(i[s]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let s=t.length,a=[];for(let o=0;o<s;o++){let l=[],c=[];l.push((o+s-1)%s,o,(o+1)%s),c.push(0,1,0);let h=Of(l);l=mu(l,1,h),c=mu(c,1,h),n||l[0]!==0||(l.push(s),c.push(c[0])),a.push(new Ki(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},s=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=n[u];d||(n[u]=d=[]),d.push(c)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(h,u,d,p,m){if(d.length!==0){let g=[],f=[];Ku(d,g,f,p),g.length!==0&&m.push(new h(u,g,f))}},n=[],s=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let m=0;m<u[p].morphTargets.length;m++)d[u[p].morphTargets[m]]=-1;for(let m in d){let g=[],f=[];for(let x=0;x!==u[p].morphTargets.length;++x){let v=u[p];g.push(v.time),f.push(v.morphTarget===m?1:0)}n.push(new Ki(".morphTargetInfluence["+m+"]",g,f))}l=d.length*a}else{let d=".bones["+t[h].name+"]";i(Ji,d+".position",u,"pos",n),i(Qt,d+".quaternion",u,"rot",n),i(Ji,d+".scale",u,"scl",n)}}return n.length===0?null:new this(s,l,n,o)}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let n=this.tracks[t];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Nf(r){if(r.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return Ji;case"color":return Wa;case"quaternion":return Qt;case"bool":case"boolean":return sn;case"string":return an}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(r.type);if(r.times===void 0){let t=[],i=[];Ku(r.keys,t,i,"value"),r.times=t,r.values=i}return e.parse!==void 0?e.parse(r):new e(r.name,r.times,r.values,r.interpolation)}var on={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(this.files[r]=e)},get:function(r){if(this.enabled!==!1)return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}},Xl=class{constructor(e,t,i){let n=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){l++,a===!1&&n.onStart!==void 0&&n.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return s?s(h):h},this.setURLModifier=function(h){return s=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Uf=new Xl,Yi=class{constructor(e){this.manager=e!==void 0?e:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise((function(n,s){i.load(e,n,t,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vi={},jl=class extends Error{constructor(e,t){super(e),this.response=t}},xs=class extends Yi{constructor(e){super(e)}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=on.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout((()=>{t&&t(s),this.manager.itemEnd(e)}),0),s;if(Vi[e]!==void 0)return void Vi[e].push({onLoad:t,onProgress:i,onError:n});Vi[e]=[],Vi[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then((c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Vi[e],u=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),p=d?parseInt(d):0,m=p!==0,g=0,f=new ReadableStream({start(x){(function v(){u.read().then((({done:_,value:M})=>{if(_)x.close();else{g+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:p});for(let S=0,b=h.length;S<b;S++){let B=h[S];B.onProgress&&B.onProgress(E)}x.enqueue(M),v()}}))})()}});return new Response(f)}throw new jl(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)})).then((c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then((h=>new DOMParser().parseFromString(h,o)));case"json":return c.json();default:if(o===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then((p=>d.decode(p)))}}})).then((c=>{on.add(e,c);let h=Vi[e];delete Vi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}})).catch((c=>{let h=Vi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Vi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)})).finally((()=>{this.manager.itemEnd(e)})),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Xa=class extends Yi{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=on.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a;let o=ss("img");function l(){h(),on.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),n&&n(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}};var Cr=class extends Yi{constructor(e){super(e)}load(e,t,i,n){let s=new vt,a=new Xa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,(function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)}),i,n),s}},Rr=class extends ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Br=class extends Rr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zo=new Ce,fu=new y,gu=new y,ys=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;fu.setFromMatrixPosition(e.matrixWorld),t.position.copy(fu),gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gu),t.updateMatrixWorld(),Zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=class extends ys{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=2*xr*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;i===t.fov&&n===t.aspect&&s===t.far||(t.fov=i,t.aspect=n,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fn=class extends Rr{constructor(e,t,i=0,n=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.distance=i,this.angle=n,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new ql}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},vu=new Ce,Yr=new y,Qo=new y,Kl=class extends ys{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new y(1,0,0),new y(-1,0,0),new y(0,0,1),new y(0,0,-1),new y(0,1,0),new y(0,-1,0)],this._cubeUps=[new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,1,0),new y(0,0,1),new y(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Yr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Yr),Qo.copy(i.position),Qo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Qo),i.updateMatrixWorld(),n.makeTranslation(-Yr.x,-Yr.y,-Yr.z),vu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vu)}},Pr=class extends Rr{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Kl}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Jl=class extends ys{constructor(){super(new un(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ri=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ht.DEFAULT_UP),this.updateMatrix(),this.target=new ht,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var gn=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,n=e.length;i<n;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ja=class extends Ze{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var qa=class extends Yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=on.get(e);if(a!==void 0)return s.manager.itemStart(e),a.then?void a.then((c=>{t&&t(c),s.manager.itemEnd(e)})).catch((c=>{n&&n(c)})):(setTimeout((function(){t&&t(a),s.manager.itemEnd(e)}),0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let l=fetch(e,o).then((function(c){return c.blob()})).then((function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))})).then((function(c){return on.add(e,c),t&&t(c),s.manager.itemEnd(e),c})).catch((function(c){n&&n(c),on.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)}));on.add(e,l),s.manager.itemStart(e)}};var Ov=new Ce,Nv=new Ce,Uv=new Ce;var Fv=new y,Hv=new Re,Gv=new y,Vv=new y;var zv=new y,kv=new Re,Wv=new y,Xv=new y;var Yl=class{constructor(e,t,i){let n,s,a;switch(this.binding=e,this.valueSize=i,t){case"quaternion":n=this._slerp,s=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*i),this._workIndex=5;break;case"string":case"bool":n=this._select,s=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(5*i);break;default:n=this._lerp,s=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*i)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=s,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,n=this.valueSize,s=e*n+n,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==n;++o)i[s+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,s,0,o,n)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,n,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,n=e*t+t,s=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(i,n,l,1-s,t)}a>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,n);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,n=i*this._origIndex;e.getValue(t,n);for(let s=i,a=n;s!==a;++s)t[s]=t[n+s%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,n,s){if(n>=.5)for(let a=0;a!==s;++a)e[t+a]=e[i+a]}_slerp(e,t,i,n){Re.slerpFlat(e,t,e,t,e,i,n)}_slerpAdditive(e,t,i,n,s){let a=this._workIndex*s;Re.multiplyQuaternionsFlat(e,a,e,t,e,i),Re.slerpFlat(e,t,e,t,e,a,n)}_lerp(e,t,i,n,s){let a=1-n;for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*n}}_lerpAdditive(e,t,i,n,s){for(let a=0;a!==s;++a){let o=t+a;e[o]=e[o]+e[i+a]*n}}},oc="\\[\\]\\.:\\/",Ff=new RegExp("["+oc+"]","g"),$o="[^"+oc+"]",Hf="[^"+oc.replace("\\.","")+"]",Gf=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",$o)+/(WCOD+)?/.source.replace("WCOD",Hf)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$o)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$o)+"$"),Vf=["material","materials","bones","map"],ut=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ff,"")}static parseTrackName(e){let t=Gf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);Vf.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[n];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=class{constructor(r,e,t){let i=t||ut.parseTrackName(e);this._targetGroup=r,this._bindings=r.subscribe_(e,i)}getValue(r,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(r,e)}setValue(r,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(r,e)}bind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].bind()}unbind(){let r=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=r.length;e!==t;++e)r[e].unbind()}},ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray],ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zl=class{constructor(e,t,i=null,n=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=n;let s=t.tracks,a=s.length,o=new Array(a),l={endingStart:lr,endingEnd:lr};for(let c=0;c!==a;++c){let h=s[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let n=this._clip.duration,s=e._clip.duration,a=s/n,o=n/s;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let n=this._mixer,s=n.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=s,l[1]=s+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,n){if(!this.enabled)return void this._updateWeight(e);let s=this._startTime;if(s!==null){let l=(e-s)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===Ja)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(n,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let n=i.evaluate(e)[0];t*=n,e>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;i!==null&&(t*=i.evaluate(e)[0],e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,n=this.time+e,s=this._loopCount,a=i===2202;if(e===0)return s===-1?n:a&&(1&s)==1?t-n:n;if(i===2200){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(n>=t)n=t;else{if(!(n<0)){this.time=n;break e}n=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),n>=t||n<0){let o=Math.floor(n/t);n-=t*o,s+=Math.abs(o);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=e>0?t:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=s,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=n;if(a&&(1&s)==1)return t-n}return n}_setEndings(e,t,i){let n=this._interpolantSettings;i?(n.endingStart=cr,n.endingEnd=cr):(n.endingStart=e?this.zeroSlopeAtStart?cr:lr:ga,n.endingEnd=t?this.zeroSlopeAtEnd?cr:lr:ga)}_scheduleFading(e,t,i){let n=this._mixer,s=n.time,a=this._weightInterpolant;a===null&&(a=n._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=s,l[0]=t,o[1]=s+e,l[1]=i,this}},zf=new Float32Array(1),Ka=class extends ji{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,n=e._clip.tracks,s=n.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==s;++u){let d=n[u],p=d.name,m=h[p];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,p));continue}let g=t&&t._propertyBindings[u].binding.parsedPath;m=new Yl(ut.create(i,p,g),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,p),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,n=e._clip.uuid,s=this._actionsByClip[n];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,n,i)}let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let s=t[i];s.useCount++==0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let s=t[i];--s.useCount==0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let n=this._actions,s=this._actionsByClip,a=s[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=n.length,n.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],n=e._cacheIndex;i._cacheIndex=n,t[n]=i,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,a=this._actionsByClip,o=a[s],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete a[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,n=t.length;i!==n;++i){let s=t[i];--s.referenceCount==0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,n=this._nActiveActions++,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,n=--this._nActiveActions,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_addInactiveBinding(e,t,i){let n=this._bindingsByRootAndName,s=this._bindings,a=n[t];a===void 0&&(a={},n[t]=a),a[i]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,n=i.rootNode.uuid,s=i.path,a=this._bindingsByRootAndName,o=a[n],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[s],Object.keys(o).length===0&&delete a[n]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,n=this._nActiveBindings++,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,n=--this._nActiveBindings,s=t[n];e._cacheIndex=n,t[n]=e,s._cacheIndex=i,t[i]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new ka(new Float32Array(2),new Float32Array(2),1,zf),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,n=--this._nActiveControlInterpolants,s=t[n];e.__cacheIndex=n,t[n]=e,s.__cacheIndex=i,t[i]=s}clipAction(e,t,i){let n=t||this._root,s=n.uuid,a=typeof e=="string"?Ci.findByName(n,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(i=a!==null?a.blendMode:Tp),l!==void 0){let u=l.actionByRoot[s];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Zl(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,s),h}existingAction(e,t){let i=t||this._root,n=i.uuid,s=typeof e=="string"?Ci.findByName(i,e):e,a=s?s.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,n=this.time+=e,s=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(n,e,s,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,n=this._actionsByClip,s=n[i];if(s!==void 0){let a=s.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete n[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let s in i){let a=i[s].actionByRoot[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let n=this._bindingsByRootAndName[t];if(n!==void 0)for(let s in n){let a=n[s];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var As=class{constructor(e,t,i,n,s){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=i,this.elementSize=n,this.count=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}};var jv=new fe;var qv=new y,Kv=new y;var Jv=new y;var Yv=new y,Zv=new Ce,Qv=new Ce;var $v=new y,e_=new we,t_=new we;var i_=new y,n_=new y,r_=new y;var s_=new y,a_=new On;var o_=new St;var l_=new y;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");async function Qu(r,e,t,i){let{parser:n}=e,s=await n.getDependencies("material"),a=t.map(m=>{if(m.status!=="fulfilled")return null;let g=m.value;return g.colorSpace=ct,new ti({map:g,emissive:16774376,emissiveMap:g,emissiveIntensity:1.05,roughness:.58})});function o(m){return new je(m.array,m.size,m.normalized)}function l([m,g,f,x]){return new zt(new y(m,g,f),x)}let c=m=>{let g=new Ze;g.setIndex(o(m.i));for(let[f,x]of Object.entries(m.a))g.setAttribute(f,o(x));return g.boundingSphere=l(m.s),g},h=r.geometry.map(c),u=r.continuation?h.map(()=>[]):null,d=new yt;for(let m of r.nodes){let g=h[m.g],f=m.m>=0?s[m.m]:m.m===-1?i:a[-2-m.m];if(!f)continue;let x;m.instances?(x=new wi(g,f,m.instances.array.length/16),x.instanceMatrix.array=m.instances.array,x.boundingSphere=l(m.s)):x=new tt(g,f),m.matrix&&x.matrix.fromArray(m.matrix),x.matrixAutoUpdate=!1,d.add(x),u?.[m.g].push(x)}d.updateMatrixWorld(!0);async function p(m,g){if(m.geometry.length!==h.length)throw Error("Unexpected complete street geometry count");let f=0;for(let[x,v]of m.geometry.entries()){let _=h[x];if(_.index.count===v.i.array.length)continue;let M=c(v);for(let E of u[x])E.geometry=M;_.dispose(),f+=v.i.array.byteLength;for(let E of Object.values(v.a))f+=E.array.byteLength;g&&f>=640*1024&&(await new Promise(E=>requestAnimationFrame(E)),f=0)}h.length=u.length=0}return{scene:d,parser:n,lights:r.lights,flares:r.flares,continuation:r.continuation,entryPacket:r.entryPacket,installGeometry:p}}async function cc(r,e){let t=await fetch(e,{priority:"high"});if(!t.ok)throw Error("Street geometry request failed ("+t.status+")");let i=await t.arrayBuffer(),n=r?{entry:r,tail:i}:i,s;if(r&&typeof Worker<"u")try{s=new Worker(new URL("street-worker.js?v=stream-2",import.meta.url),{name:"layout"})}catch{}if(!s){let{prepareLayout:a}=await Promise.resolve().then(()=>(Zu(),Yu));return(await a({data:n}))[0]}try{return await new Promise((a,o)=>{s.onerror=o,s.onmessage=l=>l.data.error?o(Error(l.data.error)):a(l.data),s.postMessage(n,r?[r,i]:[i])})}finally{s.terminate()}}function to(r,e){return{name:"PortfolioPreparedAsset",beforeRoot(){e.images.forEach((t,i)=>{if(!t)return;let n=new vt(t);n.userData.mimeType=r.json.images[i].mimeType,n.needsUpdate=!0,r.sourceCache[i]=Promise.resolve(n)});for(let[t,i]of e.views)r.cache.add("bufferView:"+t,Promise.resolve(i));if(r.json.extras?.hairDetail){let t=r.json.animations.flatMap((i,n)=>i.name.startsWith("Portrait ")?[r.getDependency("animation",n)]:[]);r.cache.add("animation",Promise.all(t))}}}}var qf=`varying vec2 st;
void main() {
  st = uv;
  gl_Position = vec4(position.xy, 0., 1.);
}`;function io(r,e,t=!1){return new bt({uniforms:r,vertexShader:qf,fragmentShader:`varying vec2 st;
`+e,depthTest:!1,depthWrite:!1,toneMapped:t})}var hc=`
  #include <packing>
  uniform sampler2D sceneDepth;
  float depthAt(vec2 uv) {
    vec4 d = texture2D(sceneDepth, uv);
    #ifdef PACKED_DEPTH
      return unpackRGBAToDepth(d);
    #else
      return d.r;
    #endif
  }`,$u=`
  uniform vec3 lightPosition[5], lightPower[5];
  uniform float downlight[5];
  vec3 airLight(vec3 p) {
    vec3 light = vec3(.032, .052, .094);
    for (int i=0; i<5; ++i) {
      vec3 delta = lightPosition[i] - p;
      float r2 = dot(delta, delta);
      float cone = smoothstep(.38, .88, delta.y * inversesqrt(max(r2, .001)));
      light += lightPower[i] * mix(1., cone, downlight[i]) / (1.8 + r2);
    }
    return light;
  }`;function Kf(r){let e=new ja().copy(new oi(1,1)),t=9e3,i=new Float32Array(t*4),n=173;for(let o=0;o<i.length;++o)n=Math.imul(1664525,n)+1013904223>>>0,i[o]=n/4294967296;e.setAttribute("drop",new dn(i,4)),e.instanceCount=t;let s=new bt({uniforms:r,transparent:!0,blending:xu,depthWrite:!1,depthTest:!1,toneMapped:!1,vertexShader:`
      #include <packing>
      ${$u}
      attribute vec4 drop;
      uniform sampler2D roofDepth;
      uniform mat4 roofProjection;
      uniform vec2 size;
      uniform float seconds;
      varying vec2 streak;
      varying vec3 color;
      void main() {
        vec3 eye = cameraPosition;
        float fall = fract(drop.z - seconds * (.33 + .18*drop.w));
        float y = max(-.3, eye.y - 12.) + fall * 27.;
        vec2 xz = eye.xz + (drop.xy - .5)*46. + vec2(-.11, .045)*fall*27.;
        vec3 p = vec3(xz.x, y, xz.y);
        vec4 overhead = roofProjection * vec4(p, 1.);
        float roof = unpackRGBAToDepth(texture2D(roofDepth, overhead.xy*.5 + .5));
        float visible = smoothstep(.001, .16, (roof - (overhead.z*.5+.5))*110.);
        float range = length(eye-p);
        visible *= smoothstep(.35,1.5,range)*(1.-smoothstep(14.,24.,range));
        vec4 center = projectionMatrix * viewMatrix * vec4(p,1.);
        vec3 tail = p + vec3(-.12,1.,.045) * (.10 + .17*drop.w);
        vec4 end = projectionMatrix * viewMatrix * vec4(tail,1.);
        vec2 slope = (end.xy / max(.01,end.w) - center.xy / max(.01,center.w))*size;
        vec2 across = normalize(vec2(slope.y, -slope.x) + vec2(.0001));
        gl_Position = mix(center, end, uv.y);
        gl_Position.xy += across * (uv.x-.5) * (2.25 + 1.5*drop.w) / size * gl_Position.w;
        streak = uv;
        color = visible * (.32 + .68*drop.w) * (vec3(.14,.18,.22) + min(airLight(p)*.76,vec3(2.5)));
      }`,fragmentShader:`
      ${hc}
      uniform vec2 size;
      varying vec2 streak;
      varying vec3 color;
      void main() {
        if (gl_FragCoord.z > depthAt(gl_FragCoord.xy / size)) discard;
        float shape = (1.-abs(streak.x*2.-1.)) * sin(3.14159*streak.y);
        gl_FragColor = vec4(color, shape*.73);
      }`}),a=new tt(e,s);return a.frustumCulled=!1,a}function ed(r,e,t,i,n){let s,a,o=(F=!1)=>new Vt(1,1,{type:i,depthBuffer:F}),l=o(!0),c=o(),h=o(),u=o(),d=o(!!n);n&&r.capabilities.isWebGL2&&(d.samples=Math.min(2,r.capabilities.maxSamples));let p=r.capabilities.isWebGL2||r.extensions.has("WEBGL_depth_texture");p&&(l.depthTexture=new Tr(1,1,Ti));let m=()=>new Vt(1,1,{minFilter:xt,magFilter:xt}),g=p?null:m(),f=m();f.setSize(512,512);let x=new ls({depthPacking:Ou,side:Vn});function v(F,W){let ce=r.getClearColor(new we),A=r.getClearAlpha();s.visible=!1,e.overrideMaterial=x,r.setClearColor(16777215,1),r.setRenderTarget(F),r.render(e,W),r.setClearColor(ce,A),e.overrideMaterial=null,s.visible=!0,r.setRenderTarget(null)}let _=new un(-55,55,56,-56,.1,110.1);_.position.set(191,85,-29),_.up.set(0,0,-1),_.lookAt(191,0,-29),_.updateMatrixWorld();let M=Array.from({length:3},()=>new et(0,0,0,0)),E={sceneDepth:{value:l.depthTexture||g.texture},size:{value:new fe},seconds:{value:0},roofDepth:{value:a||f.texture},roofProjection:{value:new Ce().multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)},lightPosition:{value:Array.from({length:5},()=>new y)},lightPower:{value:Array.from({length:5},()=>new we)},downlight:{value:new Float32Array(5)}},S=io({...E,image:{value:l.texture},source:{value:M},projectionInverse:{value:t.projectionMatrixInverse},eyeMatrix:{value:t.matrixWorld},clipRange:{value:new fe(t.near,t.far)},focusDistance:{value:0}},`
    ${hc}
    ${$u}
    uniform sampler2D image;
    uniform mat4 projectionInverse, eyeMatrix;
    uniform vec4 source[3];
    uniform vec2 size, clipRange;
    uniform float focusDistance;
    float distanceAt(float z) { return clipRange.x * clipRange.y / (clipRange.y-z*(clipRange.y-clipRange.x)); }
    vec3 streetColor(float distance) {
      vec3 color = texture2D(image,st).rgb;
      if (focusDistance <= 0.) return color;
      float radius = clamp(1.-focusDistance/distance,0.,1.) * min(3.,size.y*.0032);
      if (radius < .35) return color;
      float total = 1.;
      for (int i=0; i<6; ++i) {
        float a = 1.0472*float(i);
        vec2 uv = st + radius*vec2(cos(a),sin(a))/size;
        float weight = smoothstep(.55,.92,distanceAt(depthAt(uv))/distance);
        color += weight*texture2D(image,uv).rgb;
        total += weight;
      }
      return color/total;
    }
    void main() {
      float depth = depthAt(st);
      vec4 end = projectionInverse * vec4(st*2.-1., depth*2.-1., 1.);
      vec3 segment = mat3(eyeMatrix) * (end.xyz/end.w);
      vec3 ray = normalize(segment);
      float path = min(length(segment), 95.), previous = 0., transmission = 1.;
      vec3 scatter = vec3(0.);
      float jitter = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715))));
      for (int i=1; i<=20; ++i) {
        float f = float(i)/20., next = f*f*path, stepLength = next-previous;
        vec3 p = eyeMatrix[3].xyz + ray*(previous + stepLength*(.25+.5*jitter));
        float bank = .82 + .18*sin(p.z*.31 + p.y*.9)*sin(p.x*.42-p.z*.12);
        float density = .0017 + .017*exp(-max(p.y,0.)*.18)*bank;
        float pass = exp(-density*stepLength);
        scatter += transmission*(1.-pass)*airLight(p);
        transmission *= pass;
        previous = next;
      }
      vec3 c = streetColor(distanceAt(depth)) * transmission + scatter;
      vec2 aspect = vec2(size.x/size.y,1.);
      for (int i=0; i<3; ++i) {
        vec4 s = source[i];
        if (s.w<=0.) continue;
        vec2 delta = (st-s.xy)*aspect;
        float visible = smoothstep(-.16,-.025,distanceAt(depthAt(s.xy))-distanceAt(s.z));
        vec2 axis = (s.xy-.5)*aspect, screen = (st-.5)*aspect;
        float halo = exp(-length(delta)*72.);
        float streak = exp(-abs(delta.x)*29.-abs(delta.y)*780.);
        float ghost = 1.-smoothstep(.014,.022,length(screen+.48*axis));
        c += visible*s.w*(vec3(.84,.56,.33)*(halo+.32*streak) + vec3(.012,.026,.026)*ghost);
      }
      gl_FragColor = vec4(c,1.);
    }`),b=Kf(E),B;n&&(b.material.depthTest=!0,Object.assign(b.material,{blending:yu,blendSrc:ns,blendDst:$l,blendSrcAlpha:Au,blendDstAlpha:$l}),(r.capabilities.isWebGL2||r.extensions.has("EXT_frag_depth"))&&(B=io(E,`${hc}
        void main(){gl_FragDepthEXT=depthAt(st); gl_FragColor=vec4(0.);}`),B.extensions.fragDepth=!0,B.depthTest=B.depthWrite=!0,B.depthFunc=Mu,p||(B.defines={PACKED_DEPTH:1}))),p||(S.defines={PACKED_DEPTH:1},b.material.defines={PACKED_DEPTH:1});let L=io({image:{value:c.texture},stepUV:{value:new fe},threshold:{value:i===Zt?.65:.95}},`uniform sampler2D image;
    uniform vec2 stepUV;
    uniform float threshold;
    vec3 tap(vec2 uv) {
      vec3 c = texture2D(image,uv).rgb;
      if (threshold <= 0.) return c;
      float lum = dot(c,vec3(.2126,.7152,.0722));
      return min(c,vec3(12.))*smoothstep(threshold*.65,threshold*1.35,lum);
    }
    void main() {
      vec3 c = tap(st)*.227;
      c += .316*(tap(st+1.385*stepUV)+tap(st-1.385*stepUV));
      c += .0705*(tap(st+3.231*stepUV)+tap(st-3.231*stepUV));
      gl_FragColor = vec4(c,1.);
    }`),z=io({image:{value:c.texture},glow:{value:u.texture},drops:{value:d.texture}},`uniform sampler2D image, glow, drops;
    void main() {
      vec2 uv = st;
      vec4 dynamicLayer = texture2D(drops,uv);
      vec3 background = texture2D(image,uv).rgb + .24*texture2D(glow,uv).rgb;
      // Cool the wet street in shadow while leaving signs and skin warm.
      float shade = 1.-smoothstep(.04,.58,dot(background,vec3(.2126,.7152,.0722)));
      background *= mix(vec3(1.04,.96,.89),vec3(.46,.74,1.38),shade);
      vec3 c = background * ${n?"(1.-dynamicLayer.a)":"1."} + dynamicLayer.rgb;
      vec2 centered = st*2.-1.;
      gl_FragColor = vec4(c*(1.-.055*dot(centered,centered)),1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      float scan = .5+.5*cos(3.14159*floor(gl_FragCoord.y));
      vec3 grille = .5+.5*cos(2.0944*(floor(gl_FragCoord.x)+vec3(0.,1.,2.)));
      gl_FragColor.rgb *= 1.-.018*scan-.008*grille;
    }`,!0),Z=new tt(new oi(2,2),S);Z.frustumCulled=!1;let U=new bi,q=new On,k=new bi;U.add(Z),k.add(b);function le(F,W){Z.material=W,r.setRenderTarget(F),r.render(U,q)}let xe=[],Q=[],Y=[],oe=[];return{configure(F,W,ce,A){s=F,a=A,E.roofDepth.value=A||f.texture,oe.push(...W),ce?xe.push(...ce.map(w=>new y(...w))):e.traverse(w=>{w.isMesh&&["Street lamp lens","MI_Advertising_Signboard"].includes(w.material.name)&&xe.push(new St().setFromObject(w).getCenter(new y))}),Q.push(...xe.map(()=>new y))},restore(){a||v(f,_)},capture(F=!0){S.uniforms.focusDistance.value=n?t.focus:0;let W=r.getDrawingBufferSize(E.size.value);for(let N of[l,c,d,g])N?.setSize(W.x,W.y);let ce=Math.max(1,Math.round(W.x/6)),A=Math.max(1,Math.round(W.y/6));h.setSize(ce,A),u.setSize(ce,A),oe.sort((N,K)=>N.position.distanceToSquared(t.position)-K.position.distanceToSquared(t.position));for(let N=0;N<Math.min(oe.length,5);N++){let K=oe[N];E.lightPosition.value[N].copy(K.position),E.lightPower.value[N].copy(K.color).multiplyScalar(K.intensity*.11),E.downlight.value[N]=+!!K.isSpotLight}Y.length=0;for(let N=0;N<xe.length;N++){let K=Q[N].copy(xe[N]).project(t);Math.abs(K.x)<.96&&Math.abs(K.y)<.96&&K.z>-1&&K.z<1&&Y.push(K)}Y.sort((N,K)=>N.z-K.z),M.forEach((N,K)=>{let P=Y[K];P?N.set(P.x*.5+.5,P.y*.5+.5,P.z*.5+.5,.62):N.w=0}),g&&v(g,t),r.setRenderTarget(l),F?r.render(e,t):r.clear(),le(c,S);let w=L.uniforms.threshold.value;L.uniforms.image.value=c.texture,L.uniforms.stepUV.value.set(1.2/ce,0),le(h,L),L.uniforms.image.value=h.texture,L.uniforms.stepUV.value.set(0,1.2/A),L.uniforms.threshold.value=-.01,le(u,L),L.uniforms.threshold.value=w,r.setRenderTarget(null)},draw(F,W=!0){E.seconds.value=F,r.setRenderTarget(d),n&&(B?le(d,B):(r.setClearAlpha(0),r.clear(),r.setClearAlpha(1)),r.autoClear=!1,W&&r.render(n,t)),r.render(k,t),r.autoClear=!0,le(null,z)}}}Ts();var td=[.97,0,0,.958,1,6];var id=[{fill:"#f6f7f3",path:["M13 22H25V31L9 47V32L13 28Z","M46 22H57V29L61 33V47L46 32Z","M29 57H40L44 61H60V72L43 89L55 101H94L106 89H122L99 112H50L35 97L20 112H8V108L27 89L20 82L9 93V77Z","M28 74L35 81L45 71H31Z","M72 6H118V17H100L93 24H116V71L102 85H66V36L78 24L85 17H64V14Z","M77 40V74H83V35H82Z","M99 35V73L105 67V35Z","M88 35V43H94V35Z","M88 50V59H94V50Z","M88 66V74H94V66Z"].join(" ")},{fill:"#ffea30",path:"M10 17L21 6H30V0H41V6H59V17H41V35L58 52H43L35 44L9 70V55L30 34V17Z M107 112L120 99V112Z"}];var Dr;function Jf(){if(Dr)return Dr;let r=typeof OffscreenCanvas=="function"?new OffscreenCanvas(256,256):document.createElement("canvas");r.width=r.height=256;let e=r.getContext("2d");e.setTransform(2,0,0,2,0,8),e.transform(...td);for(let{fill:t,path:i}of id)e.fillStyle=t,e.fill(new Path2D(i),"evenodd");return Dr=new Da(r),Dr.premultiplyAlpha=!0,Dr.flipY=!1,Dr}function nd(r){let e=r.material;e.roughness=.84,e.onBeforeCompile=Yf}function Yf(r){r.uniforms.noodlePrint={value:Jf()},r.fragmentShader=`uniform sampler2D noodlePrint;
`+r.fragmentShader.replace("#include <map_fragment>",`
    #include <map_fragment>
    vec2 uvShirt=vMapUv;
    float aa=max(.0002,fwidth(uvShirt.y));
    if(uvShirt.y<.41){
      diffuseColor.rgb*=vec3(.79,.89,1.04);
      // The front and the back occupy separate islands of the clothing atlas.
      vec2 badge=uvShirt.x<.36 ? (uvShirt-vec2(.218,.135))/vec2(.047,.037)
                               : (uvShirt-vec2(.53,.175))/vec2(.14,.111);
      vec4 mark=texture2D(noodlePrint,badge+.5)*step(max(abs(badge.x),abs(badge.y)),.5);
      diffuseColor.rgb=diffuseColor.rgb*(1.-mark.a)+mark.rgb;

      // Collar binding and the short safety-yellow marks on the right sleeve.
      if(uvShirt.x<.35){
        vec2 band=(uvShirt-vec2(.180,.022))/vec2(.045,.050);
        float binding=length(band);
        diffuseColor.rgb*=mix(.55,1.,smoothstep(1.04,1.12,binding));
        diffuseColor.rgb+=.006*(1.-smoothstep(.008,.018+aa*18.,abs(binding-1.10)));
      }
      if(uvShirt.x>.69){
        float cuff=uvShirt.y-(uvShirt.y>.27?.390:.232);
        diffuseColor.rgb*=mix(1.,.44,smoothstep(-.007-aa,-.007+aa,cuff));
        diffuseColor.rgb+=.045*(1.-smoothstep(.0005,.0005+aa,abs(cuff+.007)));
        vec2 tape=uvShirt-vec2(.819,.359);
        tape.x+=.65*tape.y;
        float stripe=max(abs(abs(tape.x)-.0065)-.004,abs(tape.y)-.012);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.75,.025),1.-smoothstep(-aa,aa,stripe));
      }
    }
  `).replace("#include <opaque_fragment>",`
    float grazing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    outgoingLight+=vec3(.017,.033,.055)*grazing*grazing;
    #include <opaque_fragment>
  `)}function rd(r,e){r.roughness=.66;let t=r.name==="Skin | frontal detail";r.customProgramCacheKey=()=>t?"portrait-eyes":"portrait-skin",r.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 viewRay=normalize(vViewPosition);
      float rim=1.-clamp(dot(viewRay,normal),0.,1.);
      vec3 scatter=mix(vec3(.11,.038,.017),vec3(.035,.10,.20),smoothstep(-.65,.65,normal.x));
      #ifdef USE_COLOR_ALPHA
        scatter*=vColor.rgb;
      #endif
      float wrap=rim*rim*smoothstep(-.8,.15,normal.y);
      // Soft bounced storefront light across the eye sockets and lower jaw.
      float top=smoothstep(-.8,.3,normal.y);
      outgoingLight+=diffuseColor.rgb*vec3(.102,.080,.07)*(.5+.5*top)+scatter*wrap;
      #include <opaque_fragment>
    `),t&&(i.uniforms.eyeLight=e,i.fragmentShader=`uniform float eyeLight;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 iris=(vMapUv-vec2(vMapUv.x<.52?.430:.614,.474))*vec2(55.,73.);
      float width=clamp(fwidth(iris.y)*.65,.045,.7);
      vec2 lightSpot=iris+vec2(.27,.23)-normal.xy*.26+viewRay.xy*.32;
      float glint=1.-smoothstep(.14-width,.14+width,length(lightSpot));
      float cornea=1.-smoothstep(.65,1.,length(iris));
      outgoingLight+=eyeLight*cornea*(glint*vec3(.36,.44,.52)+vec3(.018,.012,.008));
      #include <opaque_fragment>
    `))}}function sd(r,e){let t=r.material;if(!t.alphaTest)return;let i=t.name.includes("fiber clumps"),n=r.geometry.attributes.position,s=new Float32Array(n.count*2);for(let o=0;o<n.count;o++){let l=n.getY(o);s[2*o]=1,s[2*o+1]=1-Le.smoothstep(l,1.54,1.715)}r.geometry.setAttribute("strandFlow",new je(s,2)),t.map.anisotropy=4,t.roughness=.73,t.sheen=.14,t.sheenColor.set(7498083),t.sheenRoughness=.65,i&&(t.anisotropy=.19,t.anisotropyRotation=Math.PI/2),t.alphaTest=i?.24:.23;let a={value:!1};r.onBeforeRender=o=>{a.value=(o.getRenderTarget()?.samples||0)>1,t.alphaToCoverage=a.value},t.onBeforeCompile=o=>{o.uniforms.hairMS=a,o.uniforms.hairSway=e,o.vertexShader=`attribute vec2 strandFlow; varying float density; uniform vec3 hairSway;
`+o.vertexShader.replace("#include <skinning_vertex>",`
        #include <skinning_vertex>
        density=strandFlow.x;
        transformed+=strandFlow.y*hairSway;
      `),o.fragmentShader=`uniform bool hairMS; varying float density;
`+o.fragmentShader.replace("#include <alphatest_fragment>",`
        float coverage=diffuseColor.a*density;
        if(hairMS){
          float width=clamp(fwidth(coverage),0.12,0.38);
          coverage=smoothstep(alphaTest-width,alphaTest+width,coverage);
          if(coverage<.02)discard;
        }else if(coverage<alphaTest)discard;
      `).replace("#include <opaque_fragment>",`
        #include <opaque_fragment>
        if(hairMS)gl_FragColor.a=coverage;
      `)}}var ad=[[13,-10,9,14,-6,13,8,-4,11,-2,-2,17,-3,-1,22,-5,4,18,-10,6,30,-20,8,27,-26,8,34,-27,6,26,-25,5,23,-26,3,18,-28,2,16,-22,4,19,-24,5,22,-29,4,25,-19,3,22,-26,2,20,-21,2,18,-23,1,18,-22,1,20,-20,0,19,-19,1,11,-18,1,12,-18,1,9,-15,2,13,-6,3,8,-12,3,8,-15,4,11,-10,8,11,-4,11,8,5,13,7,7,10,3,4,9,4,-4,8,7,-4,7,4,0,6,5,5,5,6,2,6,8,0,6,4,1,7,3,0,8,5,0,8,8,3,8,13,-12,10,6,-5,10,7,-11,11,3,-14,10,6,-14,10,1,-9,7,4,-7,7,1,-3,7,6,-5,7,3,-2,5,10,4,-5,-3,24,-16,-19,41,-19,-34,46,-25,-34,57,-22,-41,49,-30,-18,52,-31,-20,51,-33,-22,49,-35,-20,49,-37,-26,45,-38,-24,48,-29,-46,49,-31,-41,54,-32,-33,46,-32,-35,38,-37,-15,30,-34,-14,27,-30,-11,29,-18,-29,30,-11,-27,32,-7,-16,17,-5,-11,-5,-7,1,-9,-2,-1,2,6,-9,-1,6,-15,2,6,-17,-2,4,-19,7,2,-12,-10,-4,-5,-7,-5,-1,-3,-6,-5,2,-5,-11,15,-3,-18,21,-5,-18,28,-7,-21,30,-10,-15,24,-11,-13,20,-8,-18,31,-7,-14,21,-2,-16,34,2,-27,16,-6,-6,2,-4,-9,1,-3,-3,-1,-1,-8,7,6,-20,-66,-4,-33,-13,5,-4,-12,7,-10,-1,5,-11,-4,8,-16,-3,8,-13,-7,6,-10,-1,8,-10,-9,2,3,-19,14,14,-15,14,19,-14,4,9,-24,9,16,-19,15,20,-19,8,7,-16,9,10,-13,13,17,-21,12,19,-24,10,24,-24,11,20,-22,13,22,-32,10,21,-30,9,15,-31,7,9,-18,8,13,-12,6,12,-4,13,5,-10,22,16,-8,35,20,-2,34,12,-4,33,9,-5,16,-7,7,7,-16,-1,-3,-11,2,-2,-5,-1,-4,-4,1,-5,1,0,-5,3,4,-7,5,7,-8,6,10,-9,8,12,-10,9,13,-10,9],[-17,-35,41,-17,-28,38,-16,-21,35,-3,-17,30,12,-10,19,28,1,25,28,7,-2,37,11,10,40,11,-1,28,7,14,23,4,22,19,1,24,18,0,27,9,4,21,18,5,10,28,5,5,29,1,10,54,1,11,60,3,8,70,2,9,62,2,7,50,-1,4,43,1,16,41,2,11,51,3,11,34,4,5,-22,4,10,-29,5,8,-14,10,-7,16,20,-18,41,30,-22,37,33,-26,23,25,-16,21,22,-14,30,19,-12,29,16,-1,18,12,1,10,9,0,11,11,-3,16,12,6,15,14,4,8,15,3,10,15,0,7,16,-9,24,20,12,11,13,12,22,16,16,24,14,13,22,16,16,12,15,8,14,14,15,8,14,7,11,14,9,4,9,-2,-10,-12,11,-45,-36,22,-70,-43,20,-72,-55,20,-74,-53,22,-72,-71,20,-87,-72,18,-117,-74,25,-141,-75,33,-153,-76,30,-148,-77,26,-134,-59,34,-137,-64,34,-142,-69,28,-141,-65,28,-140,-75,20,-121,-68,16,-109,-61,11,-88,-36,15,-66,-24,11,-89,-18,8,-95,-10,13,-69,-11,0,-30,0,-8,9,19,-13,31,26,-17,30,24,-16,35,22,-9,36,15,-17,48,2,-14,32,-4,-14,28,-5,-10,34,-2,-9,9,-1,-6,-31,-8,-7,-75,-14,-6,-106,-20,-9,-102,-21,-9,-72,-14,-6,-54,-14,-11,-40,-3,-6,-74,2,11,-80,-12,-7,-69,-2,-10,-48,-5,-4,-42,1,-2,-51,19,-6,0,26,4,-37,16,-11,-31,21,-4,-33,16,-12,-23,23,-1,-23,22,-5,-21,18,-3,-6,21,-3,12,8,-11,41,34,-21,54,36,-28,60,17,-21,61,26,-22,50,37,-28,48,25,-15,45,26,-24,44,31,-20,51,30,-22,44,25,-28,44,26,-20,31,29,-19,32,22,-14,28,24,-20,39,21,-14,33,21,-17,24,16,-15,40,34,-15,79,60,-31,90,55,-36,95,51,-34,93,51,-28,77,23,-20,59,4,-19,58,-14,-7,58,-15,-10,52,-18,-4,33,-20,2,31,-22,14,19,-27,22,5,-29,30,-7,-32,36,-14,-34,39,-17,-35,41]];var Zf={Index:[[27,2,-9],[25,1,-2],[27,0,3]],Middle:[[36,1,-7],[29,0,-1],[27,0,3]],Ring:[[32,-2,-6],[27,-1,-1],[28,0,4]],Pinky:[[22,-3,-9],[17,0,-1],[21,1,4]],Thumb:[[31,6,10],[36,6,15],[31,1,5]]},od={cinema:{Index:[[17,22,-5],[3,20,-15],[-19,6,-20]],Middle:[[32,0,-17],[-1,0,-30],[-23,1,-15]],Ring:[[30,0,-11],[1,0,-27],[-26,1,-12]],Pinky:[[21,0,-10],[6,0,-16],[-10,0,-20]]},edit:{Middle:[[-34,5,12],[-9,3,28],[19,0,19]],Ring:[[-28,4,15],[-2,2,27],[23,-1,16]],Pinky:[[-18,2,14],[0,0,17],[19,-1,10]],Thumb:[[-32,6,-7],[-32,15,-5],[-19,21,8]]},model:{Index:[[25,-7,9],[24,-4,-5],[11,-6,-25]],Middle:[[20,0,-30],[29,-1,-1],[17,1,21]],Ring:[[25,0,-21],[2,1,-26],[-24,1,-14]],Pinky:[[17,0,-15],[0,1,-17],[-19,2,-11]]},mocap:{Index:[[27,0,5],[10,0,-23],[-19,0,-20]],Middle:[[36,0,4],[-3,0,-29],[-24,0,-15]],Ring:[[32,0,1],[-3,0,-27],[-25,1,-15]],Pinky:[[22,0,4],[9,0,-14],[-11,0,-19]]},live:{Index:[[27,3,4],[19,2,-16],[-4,1,-27]],Middle:[[36,0,-5],[6,0,-29],[-20,1,-19]],Ring:[[32,0,-4],[9,0,-25],[-18,0,-22]],Pinky:[[23,-2,1],[12,-2,-12],[-3,-1,-22]]}};function ld(r,e){let t=new Map,i=new Re,n=new Re,s=new Re,a=new y,o=new y;function l(c,h,u){let d=r.getObjectByName("mixamorig"+c+"Hand"),p=r.getObjectByName("Grip_"+h),m=Object.entries(u).map(([g,f])=>f.map((x,v)=>{let _=r.getObjectByName(d.name+g+(v+1)),M=b=>e.boneInverses[e.bones.indexOf(b)],E=M(_.parent).clone().multiply(M(_).clone().invert()),S=new Re().setFromRotationMatrix(E.extractRotation(E));return{bone:_,rest:S,aim:new y(...x).normalize()}}));return()=>{p.getWorldQuaternion(i),d.getWorldQuaternion(n).invert().multiply(i);for(let g of m){let f=i.copy(n);for(let{bone:x,rest:v,aim:_}of g)a.copy(_).applyQuaternion(f),o.set(0,1,0).applyQuaternion(v),x.quaternion.copy(s.setFromUnitVectors(o,a)).multiply(v),f.premultiply(s.copy(x.quaternion).invert())}}}return c=>{if(od[c]){if(!t.has(c)){let h=l("Right",c,od[c]),u=c==="edit"||c==="model"?l("Left",c==="edit"?"edit":"model_slate",Zf):null;t.set(c,()=>{h(),u?.()})}t.get(c)()}}}function cd(r,e){if(e===Iu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),r;if(e===Ms||e===Ya){let t=r.getIndex();if(t===null){let a=[],o=r.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);r.setIndex(a),t=r.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),r}let i=t.count-2,n=[];if(e===Ms)for(let a=1;a<=i;a++)n.push(t.getX(0)),n.push(t.getX(a)),n.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(t.getX(a)),n.push(t.getX(a+1)),n.push(t.getX(a+2))):(n.push(t.getX(a+2)),n.push(t.getX(a+1)),n.push(t.getX(a)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=r.clone();return s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),r}var Ld=class extends Yi{constructor(r){super(r),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ig(e)}),this.register(function(e){return new ug(e)}),this.register(function(e){return new dg(e)}),this.register(function(e){return new pg(e)}),this.register(function(e){return new rg(e)}),this.register(function(e){return new sg(e)}),this.register(function(e){return new ag(e)}),this.register(function(e){return new og(e)}),this.register(function(e){return new tg(e)}),this.register(function(e){return new lg(e)}),this.register(function(e){return new ng(e)}),this.register(function(e){return new hg(e)}),this.register(function(e){return new cg(e)}),this.register(function(e){return new $f(e)}),this.register(function(e){return new mg(e)}),this.register(function(e){return new fg(e)})}load(r,e,t,i){let n=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let l=gn.extractUrlBase(r);s=gn.resolveURL(l,this.path)}else s=gn.extractUrlBase(r);this.manager.itemStart(r);let a=function(l){i?i(l):console.error(l),n.manager.itemError(r),n.manager.itemEnd(r)},o=new xs(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(r,function(l){try{n.parse(l,s,function(c){e(c),n.manager.itemEnd(r)},a)}catch(c){a(c)}},t,a)}setDRACOLoader(r){return this.dracoLoader=r,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(r){return this.ktx2Loader=r,this}setMeshoptDecoder(r){return this.meshoptDecoder=r,this}register(r){return this.pluginCallbacks.indexOf(r)===-1&&this.pluginCallbacks.push(r),this}unregister(r){return this.pluginCallbacks.indexOf(r)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(r),1),this}parse(r,e,t,i){let n,s={},a={},o=new TextDecoder;if(typeof r=="string")n=JSON.parse(r);else if(r instanceof ArrayBuffer)if(o.decode(new Uint8Array(r,0,4))===Id){try{s[Qe.KHR_BINARY_GLTF]=new gg(r)}catch(c){i&&i(c);return}n=JSON.parse(s[Qe.KHR_BINARY_GLTF].content)}else n=JSON.parse(o.decode(r));else n=r;if(n.asset===void 0||n.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rg(n,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let h=this.pluginCallbacks[c](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,s[h.name]=!0}if(n.extensionsUsed)for(let c=0;c<n.extensionsUsed.length;++c){let h=n.extensionsUsed[c],u=n.extensionsRequired||[];switch(h){case Qe.KHR_MATERIALS_UNLIT:s[h]=new eg;break;case Qe.KHR_DRACO_MESH_COMPRESSION:s[h]=new vg(n,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:s[h]=new _g;break;case Qe.KHR_MESH_QUANTIZATION:s[h]=new xg;break;default:u.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(s),l.setPlugins(a),l.parse(t,i)}parseAsync(r,e){let t=this;return new Promise(function(i,n){t.parse(r,e,i,n)})}};function Qf(){let r={};return{get:function(e){return r[e]},add:function(e,t){r[e]=t},remove:function(e){delete r[e]},removeAll:function(){r={}}}}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$f=class{constructor(r){this.parser=r,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let r=this.parser,e=this.parser.json.nodes||[];for(let t=0,i=e.length;t<i;t++){let n=e[t];n.extensions&&n.extensions[this.name]&&n.extensions[this.name].light!==void 0&&r._addNodeRef(this.cache,n.extensions[this.name].light)}}_loadLight(r){let e=this.parser,t="light:"+r,i=e.cache.get(t);if(i)return i;let n=e.json,s=((n.extensions&&n.extensions[this.name]||{}).lights||[])[r],a,o=new we(16777215);s.color!==void 0&&o.setRGB(s.color[0],s.color[1],s.color[2],Mt);let l=s.range!==void 0?s.range:0;switch(s.type){case"directional":a=new Ri(o),a.target.position.set(0,0,-1),a.add(a.target);break;case"point":a=new Pr(o),a.distance=l;break;case"spot":a=new fn(o),a.distance=l,s.spot=s.spot||{},s.spot.innerConeAngle=s.spot.innerConeAngle!==void 0?s.spot.innerConeAngle:0,s.spot.outerConeAngle=s.spot.outerConeAngle!==void 0?s.spot.outerConeAngle:Math.PI/4,a.angle=s.spot.outerConeAngle,a.penumbra=1-s.spot.innerConeAngle/s.spot.outerConeAngle,a.target.position.set(0,0,-1),a.add(a.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+s.type)}return a.position.set(0,0,0),a.decay=2,xn(a,s),s.intensity!==void 0&&(a.intensity=s.intensity),a.name=e.createUniqueName(s.name||"light_"+r),i=Promise.resolve(a),e.cache.add(t,i),i}getDependency(r,e){if(r==="light")return this._loadLight(e)}createNodeAttachment(r){let e=this,t=this.parser,i=t.json.nodes[r],n=(i.extensions&&i.extensions[this.name]||{}).light;return n===void 0?null:this._loadLight(n).then(function(s){return t._getNodeRef(e.cache,n,s)})}},eg=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return ei}extendParams(r,e,t){let i=[];r.color=new we(1,1,1),r.opacity=1;let n=e.pbrMetallicRoughness;if(n){if(Array.isArray(n.baseColorFactor)){let s=n.baseColorFactor;r.color.setRGB(s[0],s[1],s[2],Mt),r.opacity=s[3]}n.baseColorTexture!==void 0&&i.push(t.assignTexture(r,"map",n.baseColorTexture,ct))}return Promise.all(i)}},tg=class{constructor(r){this.parser=r,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(r,e){let t=this.parser.json.materials[r];if(!t.extensions||!t.extensions[this.name])return Promise.resolve();let i=t.extensions[this.name].emissiveStrength;return i!==void 0&&(e.emissiveIntensity=i),Promise.resolve()}},ig=class{constructor(r){this.parser=r,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:ci}extendMaterialParams(r,e){let t=this.parser,i=t.json.materials[r];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],s=i.extensions[this.name];if(s.clearcoatFactor!==void 0&&(e.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&n.push(t.assignTexture(e,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&n.push(t.assignTexture(e,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(n.push(t.assignTexture(e,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let a=s.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new fe(a,a)}return Promise.all(n)}},ng=class{constructor(r){this.parser=r,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:ci}extendMaterialParams(r,e){let t=this.parser,i=t.json.materials[r];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],s=i.extensions[this.name];return s.iridescenceFactor!==void 0&&(e.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&n.push(t.assignTexture(e,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(e.iridescenceIOR=s.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&n.push(t.assignTexture(e,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(n)}},rg=class{constructor(r){this.parser=r,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:ci}extendMaterialParams(r,e){let t=this.parser,i=t.json.materials[r];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[];e.sheenColor=new we(0,0,0),e.sheenRoughness=0,e.sheen=1;let s=i.extensions[this.name];if(s.sheenColorFactor!==void 0){let a=s.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],Mt)}return s.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&n.push(t.assignTexture(e,"sheenColorMap",s.sheenColorTexture,ct)),s.sheenRoughnessTexture!==void 0&&n.push(t.assignTexture(e,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(n)}},sg=class{constructor(r){this.parser=r,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:ci}extendMaterialParams(r,e){let t=this.parser,i=t.json.materials[r];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],s=i.extensions[this.name];return s.transmissionFactor!==void 0&&(e.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&n.push(t.assignTexture(e,"transmissionMap",s.transmissionTexture)),Promise.all(n)}},ag=class{constructor(r){this.parser=r,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:ci}extendMaterialParams(r,e){let t=this.parser,i=t.json.materials[r];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],s=i.extensions[this.name];e.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&n.push(t.assignTexture(e,"thicknessMap",s.thicknessTexture)),e.attenuationDistance=s.attenuationDistance||1/0;let a=s.attenuationColor||[1,1,1];return e.attenuationColor=new we().setRGB(a[0],a[1],a[2],Mt),Promise.all(n)}},og=class{constructor(r){this.parser=r,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:ci}extendMaterialParams(r,e){let t=this.parser.json.materials[r];if(!t.extensions||!t.extensions[this.name])return Promise.resolve();let i=t.extensions[this.name];return e.ior=i.ior!==void 0?i.ior:1.5,Promise.resolve()}},lg=class{constructor(r){this.parser=r,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:ci}extendMaterialParams(r,e){let t=this.parser,i=t.json.materials[r];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],s=i.extensions[this.name];e.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&n.push(t.assignTexture(e,"specularIntensityMap",s.specularTexture));let a=s.specularColorFactor||[1,1,1];return e.specularColor=new we().setRGB(a[0],a[1],a[2],Mt),s.specularColorTexture!==void 0&&n.push(t.assignTexture(e,"specularColorMap",s.specularColorTexture,ct)),Promise.all(n)}},cg=class{constructor(r){this.parser=r,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:ci}extendMaterialParams(r,e){let t=this.parser,i=t.json.materials[r];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],s=i.extensions[this.name];return e.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&n.push(t.assignTexture(e,"bumpMap",s.bumpTexture)),Promise.all(n)}},hg=class{constructor(r){this.parser=r,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(r){let e=this.parser.json.materials[r];return!e.extensions||!e.extensions[this.name]?null:ci}extendMaterialParams(r,e){let t=this.parser,i=t.json.materials[r];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],s=i.extensions[this.name];return s.anisotropyStrength!==void 0&&(e.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(e.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&n.push(t.assignTexture(e,"anisotropyMap",s.anisotropyTexture)),Promise.all(n)}},ug=class{constructor(r){this.parser=r,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(r){let e=this.parser,t=e.json,i=t.textures[r];if(!i.extensions||!i.extensions[this.name])return null;let n=i.extensions[this.name],s=e.options.ktx2Loader;if(!s){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(r,n.source,s)}},dg=class{constructor(r){this.parser=r,this.name=Qe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(r){let e=this.name,t=this.parser,i=t.json,n=i.textures[r];if(!n.extensions||!n.extensions[e])return null;let s=n.extensions[e],a=i.images[s.source],o=t.textureLoader;if(a.uri){let l=t.options.manager.getHandler(a.uri);l!==null&&(o=l)}return this.detectSupport().then(function(l){if(l)return t.loadTextureImage(r,s.source,o);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return t.loadTexture(r)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(r){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){r(e.height===1)}})),this.isSupported}},pg=class{constructor(r){this.parser=r,this.name=Qe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(r){let e=this.name,t=this.parser,i=t.json,n=i.textures[r];if(!n.extensions||!n.extensions[e])return null;let s=n.extensions[e],a=i.images[s.source],o=t.textureLoader;if(a.uri){let l=t.options.manager.getHandler(a.uri);l!==null&&(o=l)}return this.detectSupport().then(function(l){if(l)return t.loadTextureImage(r,s.source,o);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return t.loadTexture(r)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(r){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){r(e.height===1)}})),this.isSupported}},mg=class{constructor(r){this.name=Qe.EXT_MESHOPT_COMPRESSION,this.parser=r}loadBufferView(r){let e=this.parser.json,t=e.bufferViews[r];if(t.extensions&&t.extensions[this.name]){let i=t.extensions[this.name],n=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return n.then(function(a){let o=i.byteOffset||0,l=i.byteLength||0,c=i.count,h=i.byteStride,u=new Uint8Array(a,o,l);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(c,h,u,i.mode,i.filter).then(function(d){return d.buffer}):s.ready.then(function(){let d=new ArrayBuffer(c*h);return s.decodeGltfBuffer(new Uint8Array(d),c,h,u,i.mode,i.filter),d})})}else return null}},fg=class{constructor(r){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=r}createNodeMesh(r){let e=this.parser.json,t=e.nodes[r];if(!t.extensions||!t.extensions[this.name]||t.mesh===void 0)return null;let i=e.meshes[t.mesh];for(let o of i.primitives)if(o.mode!==di.TRIANGLES&&o.mode!==di.TRIANGLE_STRIP&&o.mode!==di.TRIANGLE_FAN&&o.mode!==void 0)return null;let n=t.extensions[this.name].attributes,s=[],a={};for(let o in n)s.push(this.parser.getDependency("accessor",n[o]).then(l=>(a[o]=l,a[o])));return s.length<1?null:(s.push(this.parser.createNodeMesh(r)),Promise.all(s).then(o=>{let l=o.pop(),c=l.isGroup?l.children:[l],h=o[0].count,u=[];for(let d of c){let p=new Ce,m=new y,g=new Re,f=new y(1,1,1),x=new wi(d.geometry,d.material,h);for(let v=0;v<h;v++)a.TRANSLATION&&m.fromBufferAttribute(a.TRANSLATION,v),a.ROTATION&&g.fromBufferAttribute(a.ROTATION,v),a.SCALE&&f.fromBufferAttribute(a.SCALE,v),x.setMatrixAt(v,p.compose(m,g,f));for(let v in a)if(v==="_COLOR_0"){let _=a[v];x.instanceColor=new dn(_.array,_.itemSize,_.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&d.geometry.setAttribute(v,a[v]);ht.prototype.copy.call(x,d),this.parser.assignFinalMaterial(x),u.push(x)}return l.isGroup?(l.clear(),l.add(...u),l):u[0]}))}},Id="glTF",bs=12,hd={JSON:1313821514,BIN:5130562},gg=class{constructor(r){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(r,0,bs),t=new TextDecoder;if(this.header={magic:t.decode(new Uint8Array(r.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Id)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-bs,n=new DataView(r,bs),s=0;for(;s<i;){let a=n.getUint32(s,!0);s+=4;let o=n.getUint32(s,!0);if(s+=4,o===hd.JSON){let l=new Uint8Array(r,bs+s,a);this.content=t.decode(l)}else if(o===hd.BIN){let l=bs+s;this.body=r.slice(l,l+a)}s+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},vg=class{constructor(r,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=r,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(r,e){let t=this.json,i=this.dracoLoader,n=r.extensions[this.name].bufferView,s=r.extensions[this.name].attributes,a={},o={},l={};for(let c in s){let h=Ac[c]||c.toLowerCase();a[h]=s[c]}for(let c in r.attributes){let h=Ac[c]||c.toLowerCase();if(s[c]!==void 0){let u=t.accessors[r.attributes[c]],d=Gr[u.componentType];l[h]=d.name,o[h]=u.normalized===!0}}return e.getDependency("bufferView",n).then(function(c){return new Promise(function(h,u){i.decodeDracoFile(c,function(d){for(let p in d.attributes){let m=d.attributes[p],g=o[p];g!==void 0&&(m.normalized=g)}h(d)},a,l,Mt,u)})})}},_g=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(r,e){return(e.texCoord===void 0||e.texCoord===r.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(r=r.clone(),e.texCoord!==void 0&&(r.channel=e.texCoord),e.offset!==void 0&&r.offset.fromArray(e.offset),e.rotation!==void 0&&(r.rotation=e.rotation),e.scale!==void 0&&r.repeat.fromArray(e.scale),r.needsUpdate=!0),r}},xg=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},Dd=class extends mn{constructor(r,e,t,i){super(r,e,t,i)}copySampleValue_(r){let e=this.resultBuffer,t=this.sampleValues,i=this.valueSize,n=r*i*3+i;for(let s=0;s!==i;s++)e[s]=t[n+s];return e}interpolate_(r,e,t,i){let n=this.resultBuffer,s=this.sampleValues,a=this.valueSize,o=a*2,l=a*3,c=i-e,h=(t-e)/c,u=h*h,d=u*h,p=r*l,m=p-l,g=-2*d+3*u,f=d-u,x=1-g,v=f-u+h;for(let _=0;_!==a;_++){let M=s[m+_+a],E=s[m+_+o]*c,S=s[p+_+a],b=s[p+_]*c;n[_]=x*M+v*E+g*S+f*b}return n}},yg=new Re,Ag=class extends Dd{interpolate_(r,e,t,i){let n=super.interpolate_(r,e,t,i);return yg.fromArray(n).normalize().toArray(n),n}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Gr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ud={9728:xt,9729:Gt,9984:fa,9985:tc,9986:Zr,9987:In},dd={33071:xi,33648:rs,10497:Xi},uc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ac={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Mg={CUBICSPLINE:void 0,LINEAR:Dn,STEP:vr},dc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sg(r){return r.DefaultMaterial===void 0&&(r.DefaultMaterial=new ti({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),r.DefaultMaterial}function zn(r,e,t){for(let i in t.extensions)r[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function xn(r,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(r.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Eg(r,e,t){let i=!1,n=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(s=!0),i&&n&&s)break}if(!i&&!n&&!s)return Promise.resolve(r);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):r.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):r.attributes.normal;o.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):r.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return i&&(r.morphAttributes.position=h),n&&(r.morphAttributes.normal=u),s&&(r.morphAttributes.color=d),r.morphTargetsRelative=!0,r})}function Tg(r,e){if(r.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)r.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(r.morphTargetInfluences.length===t.length){r.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)r.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bg(r){let e,t=r.extensions&&r.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pc(t.attributes):e=r.indices+":"+pc(r.attributes)+":"+r.mode,r.targets!==void 0)for(let i=0,n=r.targets.length;i<n;i++)e+=":"+pc(r.targets[i]);return e}function pc(r){let e="",t=Object.keys(r).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+r[t[i]]+";";return e}function Mc(r){switch(r){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wg(r){return r.search(/\.jpe?g($|\?)/i)>0||r.search(/^data\:image\/jpeg/)===0?"image/jpeg":r.search(/\.webp($|\?)/i)>0||r.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Cg=new Ce,Rg=class{constructor(r={},e={}){this.json=r,this.extensions={},this.plugins={},this.options=e,this.cache=new Qf,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let t=!1,i=!1,n=-1;typeof navigator<"u"&&(t=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,n=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||t||i&&n<98?this.textureLoader=new Cr(this.options.manager):this.textureLoader=new qa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(r){this.extensions=r}setPlugins(r){this.plugins=r}parse(r,e){let t=this,i=this.json,n=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([t.getDependencies("scene"),t.getDependencies("animation"),t.getDependencies("camera")])}).then(function(s){let a={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:t,userData:{}};return zn(n,a,i),xn(a,i),Promise.all(t._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){r(a)})}).catch(e)}_markDefs(){let r=this.json.nodes||[],e=this.json.skins||[],t=this.json.meshes||[];for(let i=0,n=e.length;i<n;i++){let s=e[i].joints;for(let a=0,o=s.length;a<o;a++)r[s[a]].isBone=!0}for(let i=0,n=r.length;i<n;i++){let s=r[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(t[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(r,e){e!==void 0&&(r.refs[e]===void 0&&(r.refs[e]=r.uses[e]=0),r.refs[e]++)}_getNodeRef(r,e,t){if(r.refs[e]<=1)return t;let i=t.clone(),n=(s,a)=>{let o=this.associations.get(s);o!=null&&this.associations.set(a,o);for(let[l,c]of s.children.entries())n(c,a.children[l])};return n(t,i),i.name+="_instance_"+r.uses[e]++,i}_invokeOne(r){let e=Object.values(this.plugins);e.push(this);for(let t=0;t<e.length;t++){let i=r(e[t]);if(i)return i}return null}_invokeAll(r){let e=Object.values(this.plugins);e.unshift(this);let t=[];for(let i=0;i<e.length;i++){let n=r(e[i]);n&&t.push(n)}return t}getDependency(r,e){let t=r+":"+e,i=this.cache.get(t);if(!i){switch(r){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(n){return n.loadNode&&n.loadNode(e)});break;case"mesh":i=this._invokeOne(function(n){return n.loadMesh&&n.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(n){return n.loadBufferView&&n.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(n){return n.loadMaterial&&n.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(n){return n.loadTexture&&n.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(n){return n.loadAnimation&&n.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(r,e)}),!i)throw new Error("Unknown type: "+r);break}this.cache.add(t,i)}return i}getDependencies(r){let e=this.cache.get(r);if(!e){let t=this,i=this.json[r+(r==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(n,s){return t.getDependency(r,s)})),this.cache.add(r,e)}return e}loadBuffer(r){let e=this.json.buffers[r],t=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&r===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(n,s){t.load(gn.resolveURL(e.uri,i.path),n,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(r){let e=this.json.bufferViews[r];return this.getDependency("buffer",e.buffer).then(function(t){let i=e.byteLength||0,n=e.byteOffset||0;return t.slice(n,n+i)})}loadAccessor(r){let e=this,t=this.json,i=this.json.accessors[r];if(i.bufferView===void 0&&i.sparse===void 0){let s=uc[i.type],a=Gr[i.componentType],o=i.normalized===!0,l=new a(i.count*s);return Promise.resolve(new je(l,s,o))}let n=[];return i.bufferView!==void 0?n.push(this.getDependency("bufferView",i.bufferView)):n.push(null),i.sparse!==void 0&&(n.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),n.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(n).then(function(s){let a=s[0],o=uc[i.type],l=Gr[i.componentType],c=l.BYTES_PER_ELEMENT,h=c*o,u=i.byteOffset||0,d=i.bufferView!==void 0?t.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,m,g;if(d&&d!==h){let f=Math.floor(u/d),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,v=e.cache.get(x);v||(m=new l(a,f*d,i.count*d/c),v=new Ba(m,d/c),e.cache.add(x,v)),g=new Pa(v,o,u%d/c,p)}else a===null?m=new l(i.count*o):m=new l(a,u,i.count*o),g=new je(m,o,p);if(i.sparse!==void 0){let f=uc.SCALAR,x=Gr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,M=new x(s[1],v,i.sparse.count*f),E=new l(s[2],_,i.sparse.count*o);a!==null&&(g=new je(g.array.slice(),g.itemSize,g.normalized));for(let S=0,b=M.length;S<b;S++){let B=M[S];if(g.setX(B,E[S*o]),o>=2&&g.setY(B,E[S*o+1]),o>=3&&g.setZ(B,E[S*o+2]),o>=4&&g.setW(B,E[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return g})}loadTexture(r){let e=this.json,t=this.options,i=e.textures[r].source,n=e.images[i],s=this.textureLoader;if(n.uri){let a=t.manager.getHandler(n.uri);a!==null&&(s=a)}return this.loadTextureImage(r,i,s)}loadTextureImage(r,e,t){let i=this,n=this.json,s=n.textures[r],a=n.images[e],o=(a.uri||a.bufferView)+":"+s.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(e,t).then(function(c){c.flipY=!1,c.name=s.name||a.name||"",c.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(c.name=a.uri);let h=(n.samplers||{})[s.sampler]||{};return c.magFilter=ud[h.magFilter]||Gt,c.minFilter=ud[h.minFilter]||In,c.wrapS=dd[h.wrapS]||Xi,c.wrapT=dd[h.wrapT]||Xi,i.associations.set(c,{textures:r}),c}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(r,e){let t=this,i=this.json,n=this.options;if(this.sourceCache[r]!==void 0)return this.sourceCache[r].then(h=>h.clone());let s=i.images[r],a=self.URL||self.webkitURL,o=s.uri||"",l=!1;if(s.bufferView!==void 0)o=t.getDependency("bufferView",s.bufferView).then(function(h){l=!0;let u=new Blob([h],{type:s.mimeType});return o=a.createObjectURL(u),o});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+r+" is missing URI and bufferView");let c=Promise.resolve(o).then(function(h){return new Promise(function(u,d){let p=u;e.isImageBitmapLoader===!0&&(p=function(m){let g=new vt(m);g.needsUpdate=!0,u(g)}),e.load(gn.resolveURL(h,n.path),p,void 0,d)})}).then(function(h){return l===!0&&a.revokeObjectURL(o),h.userData.mimeType=s.mimeType||wg(s.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),h});return this.sourceCache[r]=c,c}assignTexture(r,e,t,i){let n=this;return this.getDependency("texture",t.index).then(function(s){if(!s)return null;if(t.texCoord!==void 0&&t.texCoord>0&&(s=s.clone(),s.channel=t.texCoord),n.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let a=t.extensions!==void 0?t.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=n.associations.get(s);s=n.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(s,a),n.associations.set(s,o)}}return i!==void 0&&(s.colorSpace=i),r[e]=s,s})}assignFinalMaterial(r){let e=r.geometry,t=r.material,i=e.attributes.tangent===void 0,n=e.attributes.color!==void 0,s=e.attributes.normal===void 0;if(r.isPoints){let a="PointsMaterial:"+t.uuid,o=this.cache.get(a);o||(o=new us,$t.prototype.copy.call(o,t),o.color.copy(t.color),o.map=t.map,o.sizeAttenuation=!1,this.cache.add(a,o)),t=o}else if(r.isLine){let a="LineBasicMaterial:"+t.uuid,o=this.cache.get(a);o||(o=new qi,$t.prototype.copy.call(o,t),o.color.copy(t.color),o.map=t.map,this.cache.add(a,o)),t=o}if(i||n||s){let a="ClonedMaterial:"+t.uuid+":";i&&(a+="derivative-tangents:"),n&&(a+="vertex-colors:"),s&&(a+="flat-shading:");let o=this.cache.get(a);o||(o=t.clone(),n&&(o.vertexColors=!0),s&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(a,o),this.associations.set(o,this.associations.get(t))),t=o}r.material=t}getMaterialType(){return ti}loadMaterial(r){let e=this,t=this.json,i=this.extensions,n=t.materials[r],s,a={},o=n.extensions||{},l=[];if(o[Qe.KHR_MATERIALS_UNLIT]){let h=i[Qe.KHR_MATERIALS_UNLIT];s=h.getMaterialType(),l.push(h.extendParams(a,n,e))}else{let h=n.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let u=h.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Mt),a.opacity=u[3]}h.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",h.baseColorTexture,ct)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),s=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(r)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(r,a)})))}n.doubleSided===!0&&(a.side=Vn);let c=n.alphaMode||dc.OPAQUE;if(c===dc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,c===dc.MASK&&(a.alphaTest=n.alphaCutoff!==void 0?n.alphaCutoff:.5)),n.normalTexture!==void 0&&s!==ei&&(l.push(e.assignTexture(a,"normalMap",n.normalTexture)),a.normalScale=new fe(1,1),n.normalTexture.scale!==void 0)){let h=n.normalTexture.scale;a.normalScale.set(h,h)}if(n.occlusionTexture!==void 0&&s!==ei&&(l.push(e.assignTexture(a,"aoMap",n.occlusionTexture)),n.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=n.occlusionTexture.strength)),n.emissiveFactor!==void 0&&s!==ei){let h=n.emissiveFactor;a.emissive=new we().setRGB(h[0],h[1],h[2],Mt)}return n.emissiveTexture!==void 0&&s!==ei&&l.push(e.assignTexture(a,"emissiveMap",n.emissiveTexture,ct)),Promise.all(l).then(function(){let h=new s(a);return n.name&&(h.name=n.name),xn(h,n),e.associations.set(h,{materials:r}),n.extensions&&zn(i,h,n),h})}createUniqueName(r){let e=ut.sanitizeNodeName(r||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(r){let e=this,t=this.extensions,i=this.primitiveCache;function n(a){return t[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(o){return pd(o,a,e)})}let s=[];for(let a=0,o=r.length;a<o;a++){let l=r[a],c=bg(l),h=i[c];if(h)s.push(h.promise);else{let u;l.extensions&&l.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?u=n(l):u=pd(new Ze,l,e),i[c]={primitive:l,promise:u},s.push(u)}}return Promise.all(s)}loadMesh(r){let e=this,t=this.json,i=this.extensions,n=t.meshes[r],s=n.primitives,a=[];for(let o=0,l=s.length;o<l;o++){let c=s[o].material===void 0?Sg(this.cache):this.getDependency("material",s[o].material);a.push(c)}return a.push(e.loadGeometries(s)),Promise.all(a).then(function(o){let l=o.slice(0,o.length-1),c=o[o.length-1],h=[];for(let d=0,p=c.length;d<p;d++){let m=c[d],g=s[d],f,x=l[d];if(g.mode===di.TRIANGLES||g.mode===di.TRIANGLE_STRIP||g.mode===di.TRIANGLE_FAN||g.mode===void 0)f=n.isSkinnedMesh===!0?new br(m,x):new tt(m,x),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),g.mode===di.TRIANGLE_STRIP?f.geometry=cd(f.geometry,Ya):g.mode===di.TRIANGLE_FAN&&(f.geometry=cd(f.geometry,Ms));else if(g.mode===di.LINES)f=new Un(m,x);else if(g.mode===di.LINE_STRIP)f=new pn(m,x);else if(g.mode===di.LINE_LOOP)f=new La(m,x);else if(g.mode===di.POINTS)f=new Ia(m,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&Tg(f,n),f.name=e.createUniqueName(n.name||"mesh_"+r),xn(f,n),g.extensions&&zn(i,f,g),e.assignFinalMaterial(f),h.push(f)}for(let d=0,p=h.length;d<p;d++)e.associations.set(h[d],{meshes:r,primitives:d});if(h.length===1)return n.extensions&&zn(i,h[0],n),h[0];let u=new yt;n.extensions&&zn(i,u,n),e.associations.set(u,{meshes:r});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}loadCamera(r){let e,t=this.json.cameras[r],i=t[t.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return t.type==="perspective"?e=new At(Le.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):t.type==="orthographic"&&(e=new un(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),t.name&&(e.name=this.createUniqueName(t.name)),xn(e,t),Promise.resolve(e)}loadSkin(r){let e=this.json.skins[r],t=[];for(let i=0,n=e.joints.length;i<n;i++)t.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?t.push(this.getDependency("accessor",e.inverseBindMatrices)):t.push(null),Promise.all(t).then(function(i){let n=i.pop(),s=i,a=[],o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l];if(h){a.push(h);let u=new Ce;n!==null&&u.fromArray(n.array,l*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Nn(a,o)})}loadAnimation(r){let e=this.json,t=this,i=e.animations[r],n=i.name?i.name:"animation_"+r,s=[],a=[],o=[],l=[],c=[];for(let h=0,u=i.channels.length;h<u;h++){let d=i.channels[h],p=i.samplers[d.sampler],m=d.target,g=m.node,f=i.parameters!==void 0?i.parameters[p.input]:p.input,x=i.parameters!==void 0?i.parameters[p.output]:p.output;m.node!==void 0&&(s.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",f)),o.push(this.getDependency("accessor",x)),l.push(p),c.push(m))}return Promise.all([Promise.all(s),Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c)]).then(function(h){let u=h[0],d=h[1],p=h[2],m=h[3],g=h[4],f=[];for(let x=0,v=u.length;x<v;x++){let _=u[x],M=d[x],E=p[x],S=m[x],b=g[x];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let B=t._createAnimationTracks(_,M,E,S,b);if(B)for(let L=0;L<B.length;L++)f.push(B[L])}return new Ci(n,void 0,f)})}createNodeMesh(r){let e=this.json,t=this,i=e.nodes[r];return i.mesh===void 0?null:t.getDependency("mesh",i.mesh).then(function(n){let s=t._getNodeRef(t.meshCache,i.mesh,n);return i.weights!==void 0&&s.traverse(function(a){if(a.isMesh)for(let o=0,l=i.weights.length;o<l;o++)a.morphTargetInfluences[o]=i.weights[o]}),s})}loadNode(r){let e=this.json,t=this,i=e.nodes[r],n=t._loadNodeShallow(r),s=[],a=i.children||[];for(let l=0,c=a.length;l<c;l++)s.push(t.getDependency("node",a[l]));let o=i.skin===void 0?Promise.resolve(null):t.getDependency("skin",i.skin);return Promise.all([n,Promise.all(s),o]).then(function(l){let c=l[0],h=l[1],u=l[2];u!==null&&c.traverse(function(d){d.isSkinnedMesh&&d.bind(u,Cg)});for(let d=0,p=h.length;d<p;d++)c.add(h[d]);return c})}_loadNodeShallow(r){let e=this.json,t=this.extensions,i=this;if(this.nodeCache[r]!==void 0)return this.nodeCache[r];let n=e.nodes[r],s=n.name?i.createUniqueName(n.name):"",a=[],o=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(r)});return o&&a.push(o),n.camera!==void 0&&a.push(i.getDependency("camera",n.camera).then(function(l){return i._getNodeRef(i.cameraCache,n.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(r)}).forEach(function(l){a.push(l)}),this.nodeCache[r]=Promise.all(a).then(function(l){let c;if(n.isBone===!0?c=new hs:l.length>1?c=new yt:l.length===1?c=l[0]:c=new ht,c!==l[0])for(let h=0,u=l.length;h<u;h++)c.add(l[h]);if(n.name&&(c.userData.name=n.name,c.name=s),xn(c,n),n.extensions&&zn(t,c,n),n.matrix!==void 0){let h=new Ce;h.fromArray(n.matrix),c.applyMatrix4(h)}else n.translation!==void 0&&c.position.fromArray(n.translation),n.rotation!==void 0&&c.quaternion.fromArray(n.rotation),n.scale!==void 0&&c.scale.fromArray(n.scale);return i.associations.has(c)||i.associations.set(c,{}),i.associations.get(c).nodes=r,c}),this.nodeCache[r]}loadScene(r){let e=this.extensions,t=this.json.scenes[r],i=this,n=new yt;t.name&&(n.name=i.createUniqueName(t.name)),xn(n,t),t.extensions&&zn(e,n,t);let s=t.nodes||[],a=[];for(let o=0,l=s.length;o<l;o++)a.push(i.getDependency("node",s[o]));return Promise.all(a).then(function(o){for(let c=0,h=o.length;c<h;c++)n.add(o[c]);let l=c=>{let h=new Map;for(let[u,d]of i.associations)(u instanceof $t||u instanceof vt)&&h.set(u,d);return c.traverse(u=>{let d=i.associations.get(u);d!=null&&h.set(u,d)}),h};return i.associations=l(n),n})}_createAnimationTracks(r,e,t,i,n){let s=[],a=r.name?r.name:r.uuid,o=[];vn[n.path]===vn.weights?r.traverse(function(u){u.morphTargetInfluences&&o.push(u.name?u.name:u.uuid)}):o.push(a);let l;switch(vn[n.path]){case vn.weights:l=Ki;break;case vn.rotation:l=Qt;break;case vn.position:case vn.scale:l=Ji;break;default:switch(t.itemSize){case 1:l=Ki;break;case 2:case 3:default:l=Ji;break}break}let c=i.interpolation!==void 0?Mg[i.interpolation]:Dn,h=this._getArrayFromAccessor(t);for(let u=0,d=o.length;u<d;u++){let p=new l(o[u]+"."+vn[n.path],e.array,h,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),s.push(p)}return s}_getArrayFromAccessor(r){let e=r.array;if(r.normalized){let t=Mc(e.constructor),i=new Float32Array(e.length);for(let n=0,s=e.length;n<s;n++)i[n]=e[n]*t;e=i}return e}_createCubicSplineTrackInterpolant(r){r.createInterpolant=function(e){let t=this instanceof Qt?Ag:Dd;return new t(this.times,this.values,this.getValueSize()/3,e)},r.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Bg(r,e,t){let i=e.attributes,n=new St;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new y(l[0],l[1],l[2]),new y(c[0],c[1],c[2])),o.normalized){let h=Mc(Gr[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let o=new y,l=new y;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){let g=Mc(Gr[d.componentType]);l.multiplyScalar(g)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}r.boundingBox=n;let a=new zt;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,r.boundingSphere=a}function pd(r,e,t){let i=e.attributes,n=[];function s(a,o){return t.getDependency("accessor",a).then(function(l){r.setAttribute(o,l)})}for(let a in i){let o=Ac[a]||a.toLowerCase();o in r.attributes||n.push(s(i[a],o))}if(e.indices!==void 0&&!r.index){let a=t.getDependency("accessor",e.indices).then(function(o){r.setIndex(o)});n.push(a)}return st.workingColorSpace!==Mt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),xn(r,e),Bg(r,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Eg(r,e.targets,t):r})}var md=class extends ht{get overrideBlinkAmount(){return this.overrideBlink==="block"?0<this.weight?1:0:this.overrideBlink==="blend"?this.weight:0}get overrideLookAtAmount(){return this.overrideLookAt==="block"?0<this.weight?1:0:this.overrideLookAt==="blend"?this.weight:0}get overrideMouthAmount(){return this.overrideMouth==="block"?0<this.weight?1:0:this.overrideMouth==="blend"?this.weight:0}constructor(r){super(),this.weight=0,this.isBinary=!1,this.overrideBlink="none",this.overrideLookAt="none",this.overrideMouth="none",this._binds=[],this.name=`VRMExpression_${r}`,this.expressionName=r,this.type="VRMExpression",this.visible=!1}addBind(r){this._binds.push(r)}applyWeight(r){var e;let t=this.isBinary?this.weight<=.5?0:1:this.weight;t*=(e=r?.multiplier)!==null&&e!==void 0?e:1,this._binds.forEach(i=>i.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(r=>r.clearAppliedWeight())}};function ui(r,e,t,i){function n(s){return s instanceof t?s:new t(function(a){a(s)})}return new(t||(t=Promise))(function(s,a){function o(h){try{c(i.next(h))}catch(u){a(u)}}function l(h){try{c(i.throw(h))}catch(u){a(u)}}function c(h){h.done?s(h.value):n(h.value).then(o,l)}c((i=i.apply(r,e||[])).next())})}function Pg(r,e,t){var i,n;let s=r.parser.json,a=(i=s.nodes)===null||i===void 0?void 0:i[e];if(a==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${e}] of glTF but the node doesn't exist`),null;let o=a.mesh;if(o==null)return null;let l=(n=s.meshes)===null||n===void 0?void 0:n[o];if(l==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${o}] of glTF but the mesh doesn't exist`),null;let c=l.primitives.length,h=[];return t.traverse(u=>{h.length<c&&u.isMesh&&h.push(u)}),h}function fd(r,e){return ui(this,void 0,void 0,function*(){let t=yield r.parser.getDependency("node",e);return Pg(r,e,t)})}function gd(r,e){var t,i;let n=parseInt("160",10),s=null;if(n>=133)s=(i=(t=r.associations.get(e))===null||t===void 0?void 0:t.materials)!==null&&i!==void 0?i:null;else{let a=r.associations.get(e);a?.type==="materials"&&(s=a.index)}return s}var Sc={Aa:"aa",Ih:"ih",Ou:"ou",Ee:"ee",Oh:"oh",Blink:"blink",Happy:"happy",Angry:"angry",Sad:"sad",Relaxed:"relaxed",LookUp:"lookUp",Surprised:"surprised",LookDown:"lookDown",LookLeft:"lookLeft",LookRight:"lookRight",BlinkLeft:"blinkLeft",BlinkRight:"blinkRight",Neutral:"neutral"};function Lg(r){return Math.max(Math.min(r,1),0)}var vd=class Od{get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(Sc));return Object.entries(this._expressionMap).forEach(([i,n])=>{t.has(i)&&(e[i]=n)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(Sc));return Object.entries(this._expressionMap).forEach(([i,n])=>{t.has(i)||(e[i]=n)}),e}constructor(){this.blinkExpressionNames=["blink","blinkLeft","blinkRight"],this.lookAtExpressionNames=["lookLeft","lookRight","lookUp","lookDown"],this.mouthExpressionNames=["aa","ee","ih","oh","ou"],this._expressions=[],this._expressionMap={}}copy(e){return this._expressions.concat().forEach(t=>{this.unregisterExpression(t)}),e._expressions.forEach(t=>{this.registerExpression(t)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new Od().copy(this)}getExpression(e){var t;return(t=this._expressionMap[e])!==null&&t!==void 0?t:null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);t===-1&&console.warn("VRMExpressionManager: The specified expressions is not registered"),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){var t;return(t=this.getExpression(e)?.weight)!==null&&t!==void 0?t:null}setValue(e,t){let i=this.getExpression(e);i&&(i.weight=Lg(t))}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(t=>{t.clearAppliedWeight()}),this._expressions.forEach(t=>{let i=1,n=t.expressionName;this.blinkExpressionNames.indexOf(n)!==-1&&(i*=e.blink),this.lookAtExpressionNames.indexOf(n)!==-1&&(i*=e.lookAt),this.mouthExpressionNames.indexOf(n)!==-1&&(i*=e.mouth),t.applyWeight({multiplier:i})})}_calculateWeightMultipliers(){let e=1,t=1,i=1;return this._expressions.forEach(n=>{e-=n.overrideBlinkAmount,t-=n.overrideLookAtAmount,i-=n.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),i=Math.max(0,i),{blink:e,lookAt:t,mouth:i}}},ws={Color:"color",EmissionColor:"emissionColor",ShadeColor:"shadeColor",MatcapColor:"matcapColor",RimColor:"rimColor",OutlineColor:"outlineColor"},Ig={_Color:ws.Color,_EmissionColor:ws.EmissionColor,_ShadeColor:ws.ShadeColor,_RimColor:ws.RimColor,_OutlineColor:ws.OutlineColor},Dg=new we,Ec=class Nd{constructor({material:e,type:t,targetValue:i,targetAlpha:n}){this.material=e,this.type=t,this.targetValue=i,this.targetAlpha=n??1;let s=this._initColorBindState(),a=this._initAlphaBindState();this._state={color:s,alpha:a}}applyWeight(e){let{color:t,alpha:i}=this._state;if(t!=null){let{propertyName:n,deltaValue:s}=t;this.material[n]?.add(Dg.copy(s).multiplyScalar(e))}if(i!=null){let{propertyName:n,deltaValue:s}=i;this.material[n]!=null&&(this.material[n]+=s*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:i,initialValue:n}=e;this.material[i]?.copy(n)}if(t!=null){let{propertyName:i,initialValue:n}=t;this.material[i]!=null&&(this.material[i]=n)}}_initColorBindState(){var e,t,i;let{material:n,type:s,targetValue:a}=this,o=this._getPropertyNameMap(),l=(t=(e=o?.[s])===null||e===void 0?void 0:e[0])!==null&&t!==void 0?t:null;if(l==null)return console.warn(`Tried to add a material color bind to the material ${(i=n.name)!==null&&i!==void 0?i:"(no name)"}, the type ${s} but the material or the type is not supported.`),null;let c=n[l].clone(),h=new we(a.r-c.r,a.g-c.g,a.b-c.b);return{propertyName:l,initialValue:c,deltaValue:h}}_initAlphaBindState(){var e,t,i;let{material:n,type:s,targetAlpha:a}=this,o=this._getPropertyNameMap(),l=(t=(e=o?.[s])===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null;if(l==null&&a!==1)return console.warn(`Tried to add a material alpha bind to the material ${(i=n.name)!==null&&i!==void 0?i:"(no name)"}, the type ${s} but the material or the type does not support alpha.`),null;if(l==null)return null;let c=n[l],h=a-c;return{propertyName:l,initialValue:c,deltaValue:h}}_getPropertyNameMap(){var e,t;return(t=(e=Object.entries(Nd._propertyNameMapMap).find(([i])=>this.material[i]===!0))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}};Ec._propertyNameMapMap={isMeshStandardMaterial:{color:["color","opacity"],emissionColor:["emissive",null]},isMeshBasicMaterial:{color:["color","opacity"]},isMToonMaterial:{color:["color","opacity"],emissionColor:["emissive",null],outlineColor:["outlineColorFactor",null],matcapColor:["matcapFactor",null],rimColor:["parametricRimColorFactor",null],shadeColor:["shadeColorFactor",null]}};var _d=class{constructor({primitives:r,index:e,weight:t}){this.primitives=r,this.index=e,this.weight=t}applyWeight(r){this.primitives.forEach(e=>{var t;((t=e.morphTargetInfluences)===null||t===void 0?void 0:t[this.index])!=null&&(e.morphTargetInfluences[this.index]+=this.weight*r)})}clearAppliedWeight(){this.primitives.forEach(r=>{var e;((e=r.morphTargetInfluences)===null||e===void 0?void 0:e[this.index])!=null&&(r.morphTargetInfluences[this.index]=0)})}},xd=new fe,Tc=class Ud{constructor({material:e,scale:t,offset:i}){var n,s;this.material=e,this.scale=t,this.offset=i;let a=(n=Object.entries(Ud._propertyNamesMap).find(([o])=>e[o]===!0))===null||n===void 0?void 0:n[1];a==null?(console.warn(`Tried to add a texture transform bind to the material ${(s=e.name)!==null&&s!==void 0?s:"(no name)"} but the material is not supported.`),this._properties=[]):(this._properties=[],a.forEach(o=>{var l;let c=(l=e[o])===null||l===void 0?void 0:l.clone();if(!c)return null;e[o]=c;let h=c.offset.clone(),u=c.repeat.clone(),d=i.clone().sub(h),p=t.clone().sub(u);this._properties.push({name:o,initialOffset:h,deltaOffset:d,initialScale:u,deltaScale:p})}))}applyWeight(e){this._properties.forEach(t=>{let i=this.material[t.name];i!==void 0&&(i.offset.add(xd.copy(t.deltaOffset).multiplyScalar(e)),i.repeat.add(xd.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};Tc._propertyNamesMap={isMeshStandardMaterial:["map","emissiveMap","bumpMap","normalMap","displacementMap","roughnessMap","metalnessMap","alphaMap"],isMeshBasicMaterial:["map","specularMap","alphaMap"],isMToonMaterial:["map","normalMap","emissiveMap","shadeMultiplyTexture","rimMultiplyTexture","outlineWidthMultiplyTexture","uvAnimationMaskTexture"]};var Og=new Set(["1.0","1.0-beta"]),Ng=class Fd{get name(){return"VRMExpressionLoaderPlugin"}constructor(e){this.parser=e}afterRoot(e){return ui(this,void 0,void 0,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return ui(this,void 0,void 0,function*(){let t=yield this._v1Import(e);return t||(yield this._v0Import(e))||null})}_v1Import(e){var t,i;return ui(this,void 0,void 0,function*(){let n=this.parser.json;if(((t=n.extensionsUsed)===null||t===void 0?void 0:t.indexOf("VRMC_vrm"))===-1)return null;let s=(i=n.extensions)===null||i===void 0?void 0:i.VRMC_vrm;if(!s)return null;let a=s.specVersion;if(!Og.has(a))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${a}"`),null;let o=s.expressions;if(!o)return null;let l=new Set(Object.values(Sc)),c=new Map;o.preset!=null&&Object.entries(o.preset).forEach(([u,d])=>{if(d!=null){if(!l.has(u)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${u}" detected. Ignoring the expression`);return}c.set(u,d)}}),o.custom!=null&&Object.entries(o.custom).forEach(([u,d])=>{if(l.has(u)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${u}". Ignoring the expression`);return}c.set(u,d)});let h=new vd;return yield Promise.all(Array.from(c.entries()).map(([u,d])=>ui(this,void 0,void 0,function*(){var p,m,g,f,x,v,_;let M=new md(u);if(e.scene.add(M),M.isBinary=(p=d.isBinary)!==null&&p!==void 0?p:!1,M.overrideBlink=(m=d.overrideBlink)!==null&&m!==void 0?m:"none",M.overrideLookAt=(g=d.overrideLookAt)!==null&&g!==void 0?g:"none",M.overrideMouth=(f=d.overrideMouth)!==null&&f!==void 0?f:"none",(x=d.morphTargetBinds)===null||x===void 0||x.forEach(E=>ui(this,void 0,void 0,function*(){var S;if(E.node===void 0||E.index===void 0)return;let b=yield fd(e,E.node),B=E.index;if(!b.every(L=>Array.isArray(L.morphTargetInfluences)&&B<L.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${d.name} attempts to index morph #${B} but not found.`);return}M.addBind(new _d({primitives:b,index:B,weight:(S=E.weight)!==null&&S!==void 0?S:1}))})),d.materialColorBinds||d.textureTransformBinds){let E=[];e.scene.traverse(S=>{let b=S.material;b&&E.push(b)}),(v=d.materialColorBinds)===null||v===void 0||v.forEach(S=>ui(this,void 0,void 0,function*(){E.filter(b=>{let B=gd(this.parser,b);return S.material===B}).forEach(b=>{M.addBind(new Ec({material:b,type:S.type,targetValue:new we().fromArray(S.targetValue),targetAlpha:S.targetValue[3]}))})})),(_=d.textureTransformBinds)===null||_===void 0||_.forEach(S=>ui(this,void 0,void 0,function*(){E.filter(b=>{let B=gd(this.parser,b);return S.material===B}).forEach(b=>{var B,L;M.addBind(new Tc({material:b,offset:new fe().fromArray((B=S.offset)!==null&&B!==void 0?B:[0,0]),scale:new fe().fromArray((L=S.scale)!==null&&L!==void 0?L:[1,1])}))})}))}h.registerExpression(M)}))),h})}_v0Import(e){var t;return ui(this,void 0,void 0,function*(){let i=this.parser.json,n=(t=i.extensions)===null||t===void 0?void 0:t.VRM;if(!n)return null;let s=n.blendShapeMaster;if(!s)return null;let a=new vd,o=s.blendShapeGroups;if(!o)return a;let l=new Set;return yield Promise.all(o.map(c=>ui(this,void 0,void 0,function*(){var h;let u=c.presetName,d=u!=null&&Fd.v0v1PresetNameMap[u]||null,p=d??c.name;if(p==null){console.warn("VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression");return}if(l.has(p)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${u} has duplicated entries. Ignoring the expression`);return}l.add(p);let m=new md(p);e.scene.add(m),m.isBinary=(h=c.isBinary)!==null&&h!==void 0?h:!1,c.binds&&c.binds.forEach(f=>ui(this,void 0,void 0,function*(){var x;if(f.mesh===void 0||f.index===void 0)return;let v=[];(x=i.nodes)===null||x===void 0||x.forEach((M,E)=>{M.mesh===f.mesh&&v.push(E)});let _=f.index;yield Promise.all(v.map(M=>ui(this,void 0,void 0,function*(){var E;let S=yield fd(e,M);if(!S.every(b=>Array.isArray(b.morphTargetInfluences)&&_<b.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${c.name} attempts to index ${_}th morph but not found.`);return}m.addBind(new _d({primitives:S,index:_,weight:.01*((E=f.weight)!==null&&E!==void 0?E:100)}))})))}));let g=c.materialValues;g&&g.length!==0&&g.forEach(f=>{if(f.materialName===void 0||f.propertyName===void 0||f.targetValue===void 0)return;let x=[];e.scene.traverse(_=>{if(_.material){let M=_.material;Array.isArray(M)?x.push(...M.filter(E=>(E.name===f.materialName||E.name===f.materialName+" (Outline)")&&x.indexOf(E)===-1)):M.name===f.materialName&&x.indexOf(M)===-1&&x.push(M)}});let v=f.propertyName;x.forEach(_=>{if(v==="_MainTex_ST"){let E=new fe(f.targetValue[0],f.targetValue[1]),S=new fe(f.targetValue[2],f.targetValue[3]);S.y=1-S.y-E.y,m.addBind(new Tc({material:_,scale:E,offset:S}));return}let M=Ig[v];if(M){m.addBind(new Ec({material:_,type:M,targetValue:new we().fromArray(f.targetValue),targetAlpha:f.targetValue[3]}));return}console.warn(v+" is not supported")})}),a.registerExpression(m)}))),a})}};Ng.v0v1PresetNameMap={a:"aa",e:"ee",i:"ih",o:"oh",u:"ou",blink:"blink",joy:"happy",angry:"angry",sorrow:"sad",fun:"relaxed",lookup:"lookUp",lookdown:"lookDown",lookleft:"lookLeft",lookright:"lookRight",blink_l:"blinkLeft",blink_r:"blinkRight",neutral:"neutral"};var Hd=class Hr{constructor(e,t){this._firstPersonOnlyLayer=Hr.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=Hr.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=e,this.meshAnnotations=t}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMFirstPerson: humanoid must be same in order to copy");return this.meshAnnotations=e.meshAnnotations.map(t=>({meshes:t.meshes.concat(),type:t.type})),this}clone(){return new Hr(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:e=Hr.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:t=Hr.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||(this._firstPersonOnlyLayer=e,this._thirdPersonOnlyLayer=t,this.meshAnnotations.forEach(i=>{i.meshes.forEach(n=>{i.type==="firstPersonOnly"?(n.layers.set(this._firstPersonOnlyLayer),n.traverse(s=>s.layers.set(this._firstPersonOnlyLayer))):i.type==="thirdPersonOnly"?(n.layers.set(this._thirdPersonOnlyLayer),n.traverse(s=>s.layers.set(this._thirdPersonOnlyLayer))):i.type==="auto"&&this._createHeadlessModel(n)})}),this._initializedLayers=!0)}_excludeTriangles(e,t,i,n){let s=0;if(t!=null&&t.length>0)for(let a=0;a<e.length;a+=3){let o=e[a],l=e[a+1],c=e[a+2],h=t[o],u=i[o];if(h[0]>0&&n.includes(u[0])||h[1]>0&&n.includes(u[1])||h[2]>0&&n.includes(u[2])||h[3]>0&&n.includes(u[3]))continue;let d=t[l],p=i[l];if(d[0]>0&&n.includes(p[0])||d[1]>0&&n.includes(p[1])||d[2]>0&&n.includes(p[2])||d[3]>0&&n.includes(p[3]))continue;let m=t[c],g=i[c];m[0]>0&&n.includes(g[0])||m[1]>0&&n.includes(g[1])||m[2]>0&&n.includes(g[2])||m[3]>0&&n.includes(g[3])||(e[s++]=o,e[s++]=l,e[s++]=c)}return s}_createErasedMesh(e,t){let i=new br(e.geometry.clone(),e.material);i.name=`${e.name}(erase)`,i.frustumCulled=e.frustumCulled,i.layers.set(this._firstPersonOnlyLayer);let n=i.geometry,s=n.getAttribute("skinIndex"),a=s instanceof As?[]:s.array,o=[];for(let g=0;g<a.length;g+=4)o.push([a[g],a[g+1],a[g+2],a[g+3]]);let l=n.getAttribute("skinWeight"),c=l instanceof As?[]:l.array,h=[];for(let g=0;g<c.length;g+=4)h.push([c[g],c[g+1],c[g+2],c[g+3]]);let u=n.getIndex();if(!u)throw new Error("The geometry doesn't have an index buffer");let d=Array.from(u.array),p=this._excludeTriangles(d,h,o,t),m=[];for(let g=0;g<p;g++)m[g]=d[g];return n.setIndex(m),e.onBeforeRender&&(i.onBeforeRender=e.onBeforeRender),i.bind(new Nn(e.skeleton.bones,e.skeleton.boneInverses),new Ce),i}_createHeadlessModelForSkinnedMesh(e,t){let i=[];if(t.skeleton.bones.forEach((s,a)=>{this._isEraseTarget(s)&&i.push(a)}),!i.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let n=this._createErasedMesh(t,i);e.add(n)}_createHeadlessModel(e){if(e.type==="Group")if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer));else{let t=new yt;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(i=>i.type==="SkinnedMesh").forEach(i=>{let n=i;this._createHeadlessModelForSkinnedMesh(t,n)})}else if(e.type==="SkinnedMesh"){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(t=>t.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode("head")?!0:e.parent?this._isEraseTarget(e.parent):!1}};Hd.DEFAULT_FIRSTPERSON_ONLY_LAYER=9;Hd.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var L_=new y,I_=new y,D_=new Re;function Ug(r){return r.invert?r.invert():r.inverse(),r}var O_=new y,N_=new Re;var U_=new y,F_=new Re,H_=new y;var G_=new Re,V_=new Re,z_=new y,k_=new y,yd=Math.sqrt(2)/2,W_=new Re(0,0,-yd,yd),X_=new y(0,1,0);var Fg=new y,Hg=new y;function bc(r,e){return r.matrixWorld.decompose(Fg,e,Hg),e}function ro(r){return[Math.atan2(-r.z,r.x),Math.atan2(r.y,Math.sqrt(r.x*r.x+r.z*r.z))]}function Ad(r){let e=Math.round(r/2/Math.PI);return r-2*Math.PI*e}var Md=new y(0,0,1),Gg=new y,Vg=new y,zg=new y,kg=new Re,mc=new Re,Sd=new Re,Wg=new Re,fc=new yi,Xg=class Gd{get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn("VRMLookAt: euler is deprecated. use getEuler() instead."),this.getEuler(new yi)}constructor(e,t){this.offsetFromHeadBone=new y,this.autoUpdate=!0,this.faceFront=new y(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new Re)}getEuler(e){return e.set(Le.DEG2RAD*this._pitch,Le.DEG2RAD*this._yaw,0,"YXZ")}copy(e){if(this.humanoid!==e.humanoid)throw new Error("VRMLookAt: humanoid must be same in order to copy");return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new Gd(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode("head");return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){let t=this.humanoid.getRawBoneNode("head");return bc(t,e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(Md)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,i]=ro(this.faceFront);return fc.set(0,.5*Math.PI+t,i,"YZX"),e.setFromEuler(fc).premultiply(Wg.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(mc),this.getFaceFrontQuaternion(Sd),e.copy(Md).applyQuaternion(mc).applyQuaternion(Sd).applyEuler(this.getEuler(fc))}lookAt(e){let t=kg.copy(this._restHeadWorldQuaternion).multiply(Ug(this.getLookAtWorldQuaternion(mc))),i=this.getLookAtWorldPosition(Vg),n=zg.copy(e).sub(i).applyQuaternion(t).normalize(),[s,a]=ro(this.faceFront),[o,l]=ro(n),c=Ad(o-s),h=Ad(a-l);this._yaw=Le.RAD2DEG*c,this._pitch=Le.RAD2DEG*h,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(Gg)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Xg.EULER_ORDER="YXZ";var jg=new y(0,0,1),Pi=new Re,Or=new Re,hi=new yi(0,0,0,"YXZ"),qg=class{constructor(r,e,t,i,n){this.humanoid=r,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=n,this.faceFront=new y(0,0,1),this._restQuatLeftEye=new Re,this._restQuatRightEye=new Re,this._restLeftEyeParentWorldQuat=new Re,this._restRightEyeParentWorldQuat=new Re;let s=this.humanoid.getRawBoneNode("leftEye"),a=this.humanoid.getRawBoneNode("rightEye");s&&(this._restQuatLeftEye.copy(s.quaternion),bc(s.parent,this._restLeftEyeParentWorldQuat)),a&&(this._restQuatRightEye.copy(a.quaternion),bc(a.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(r,e){let t=this.humanoid.getRawBoneNode("leftEye"),i=this.humanoid.getRawBoneNode("rightEye"),n=this.humanoid.getNormalizedBoneNode("leftEye"),s=this.humanoid.getNormalizedBoneNode("rightEye");t&&(e<0?hi.x=-Le.DEG2RAD*this.rangeMapVerticalDown.map(-e):hi.x=Le.DEG2RAD*this.rangeMapVerticalUp.map(e),r<0?hi.y=-Le.DEG2RAD*this.rangeMapHorizontalInner.map(-r):hi.y=Le.DEG2RAD*this.rangeMapHorizontalOuter.map(r),Pi.setFromEuler(hi),this._getWorldFaceFrontQuat(Or),n.quaternion.copy(Or).multiply(Pi).multiply(Or.invert()),Pi.copy(this._restLeftEyeParentWorldQuat),t.quaternion.copy(n.quaternion).multiply(Pi).premultiply(Pi.invert()).multiply(this._restQuatLeftEye)),i&&(e<0?hi.x=-Le.DEG2RAD*this.rangeMapVerticalDown.map(-e):hi.x=Le.DEG2RAD*this.rangeMapVerticalUp.map(e),r<0?hi.y=-Le.DEG2RAD*this.rangeMapHorizontalOuter.map(-r):hi.y=Le.DEG2RAD*this.rangeMapHorizontalInner.map(r),Pi.setFromEuler(hi),this._getWorldFaceFrontQuat(Or),s.quaternion.copy(Or).multiply(Pi).multiply(Or.invert()),Pi.copy(this._restRightEyeParentWorldQuat),i.quaternion.copy(s.quaternion).multiply(Pi).premultiply(Pi.invert()).multiply(this._restQuatRightEye))}lookAt(r){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=Le.RAD2DEG*r.y,t=Le.RAD2DEG*r.x;this.applyYawPitch(e,t)}_getWorldFaceFrontQuat(r){if(this.faceFront.distanceToSquared(jg)<.01)return r.identity();let[e,t]=ro(this.faceFront);return hi.set(0,.5*Math.PI+e,t,"YZX"),r.setFromEuler(hi)}};qg.type="bone";var Kg=class{constructor(r,e,t,i,n){this.expressions=r,this.rangeMapHorizontalInner=e,this.rangeMapHorizontalOuter=t,this.rangeMapVerticalDown=i,this.rangeMapVerticalUp=n}applyYawPitch(r,e){e<0?(this.expressions.setValue("lookDown",0),this.expressions.setValue("lookUp",this.rangeMapVerticalUp.map(-e))):(this.expressions.setValue("lookUp",0),this.expressions.setValue("lookDown",this.rangeMapVerticalDown.map(e))),r<0?(this.expressions.setValue("lookLeft",0),this.expressions.setValue("lookRight",this.rangeMapHorizontalOuter.map(-r))):(this.expressions.setValue("lookRight",0),this.expressions.setValue("lookLeft",this.rangeMapHorizontalOuter.map(r)))}lookAt(r){console.warn("VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.");let e=Le.RAD2DEG*r.y,t=Le.RAD2DEG*r.x;this.applyYawPitch(e,t)}};Kg.type="expression";function kn(r,e,t,i){function n(s){return s instanceof t?s:new t(function(a){a(s)})}return new(t||(t=Promise))(function(s,a){function o(h){try{c(i.next(h))}catch(u){a(u)}}function l(h){try{c(i.throw(h))}catch(u){a(u)}}function c(h){h.done?s(h.value):n(h.value).then(o,l)}c((i=i.apply(r,e||[])).next())})}var Jg=`// #define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED
  varying vec3 vNormal;
#endif

#include <common>

// #include <uv_pars_vertex>
#ifdef MTOON_USE_UV
  varying vec2 vUv;

  // COMPAT: pre-r151 uses a common uvTransform
  #if THREE_VRM_THREE_REVISION < 151
    uniform mat3 uvTransform;
  #endif
#endif

// #include <uv2_pars_vertex>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    attribute vec2 uv2;
    varying vec2 vUv2;
    uniform mat3 uv2Transform;
  #endif
#endif

// #include <displacementmap_pars_vertex>
// #include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
  uniform sampler2D outlineWidthMultiplyTexture;
  uniform mat3 outlineWidthMultiplyTextureUvTransform;
#endif

uniform float outlineWidthFactor;

void main() {

  // #include <uv_vertex>
  #ifdef MTOON_USE_UV
    // COMPAT: pre-r151 uses a common uvTransform
    #if THREE_VRM_THREE_REVISION >= 151
      vUv = uv;
    #else
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
    #endif
  #endif

  // #include <uv2_vertex>
  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap
  #if THREE_VRM_THREE_REVISION < 151
    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
    #endif
  #endif

  #include <color_vertex>

  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  // we need this to compute the outline properly
  objectNormal = normalize( objectNormal );

  #include <defaultnormal_vertex>

  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
    vNormal = normalize( transformedNormal );
  #endif

  #include <begin_vertex>

  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // #include <displacementmap_vertex>
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>

  vViewPosition = - mvPosition.xyz;

  float outlineTex = 1.0;

  #ifdef OUTLINE
    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
    #endif

    #ifdef OUTLINE_WIDTH_WORLD
      float worldNormalLength = length( transformedNormal );
      vec3 outlineOffset = outlineWidthFactor * outlineTex * worldNormalLength * objectNormal;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      vec3 clipNormal = ( projectionMatrix * modelViewMatrix * vec4( objectNormal, 0.0 ) ).xyz;
      vec2 projectedNormal = normalize( clipNormal.xy );
      projectedNormal.x *= projectionMatrix[ 0 ].x / projectionMatrix[ 1 ].y;
      gl_Position.xy += 2.0 * outlineWidthFactor * outlineTex * projectedNormal.xy;
    #endif

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif

  #include <worldpos_vertex>
  // #include <envmap_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>

}`,Yg=`// #define PHONG

uniform vec3 litFactor;

uniform float opacity;

uniform vec3 shadeColorFactor;
#ifdef USE_SHADEMULTIPLYTEXTURE
  uniform sampler2D shadeMultiplyTexture;
  uniform mat3 shadeMultiplyTextureUvTransform;
#endif

uniform float shadingShiftFactor;
uniform float shadingToonyFactor;

#ifdef USE_SHADINGSHIFTTEXTURE
  uniform sampler2D shadingShiftTexture;
  uniform mat3 shadingShiftTextureUvTransform;
  uniform float shadingShiftTextureScale;
#endif

uniform float giEqualizationFactor;

uniform vec3 parametricRimColorFactor;
#ifdef USE_RIMMULTIPLYTEXTURE
  uniform sampler2D rimMultiplyTexture;
  uniform mat3 rimMultiplyTextureUvTransform;
#endif
uniform float rimLightingMixFactor;
uniform float parametricRimFresnelPowerFactor;
uniform float parametricRimLiftFactor;

#ifdef USE_MATCAPTEXTURE
  uniform vec3 matcapFactor;
  uniform sampler2D matcapTexture;
  uniform mat3 matcapTextureUvTransform;
#endif

uniform vec3 emissive;
uniform float emissiveIntensity;

uniform vec3 outlineColorFactor;
uniform float outlineLightingMixFactor;

#ifdef USE_UVANIMATIONMASKTEXTURE
  uniform sampler2D uvAnimationMaskTexture;
  uniform mat3 uvAnimationMaskTextureUvTransform;
#endif

uniform float uvAnimationScrollXOffset;
uniform float uvAnimationScrollYOffset;
uniform float uvAnimationRotationPhase;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>

// #include <uv_pars_fragment>
#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
  varying vec2 vUv;
#endif

// #include <uv2_pars_fragment>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    varying vec2 vUv2;
  #endif
#endif

#include <map_pars_fragment>

#ifdef USE_MAP
  uniform mat3 mapUvTransform;
#endif

// #include <alphamap_pars_fragment>

#if THREE_VRM_THREE_REVISION >= 132
  #include <alphatest_pars_fragment>
#endif

#include <aomap_pars_fragment>
// #include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>

#ifdef USE_EMISSIVEMAP
  uniform mat3 emissiveMapUvTransform;
#endif

// #include <envmap_common_pars_fragment>
// #include <envmap_pars_fragment>
// #include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>

// #include <bsdfs>
// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>
#if THREE_VRM_THREE_REVISION < 151
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
    return RECIPROCAL_PI * diffuseColor;
  }
#endif

#include <lights_pars_begin>

#if THREE_VRM_THREE_REVISION >= 132
  #include <normal_pars_fragment>
#endif

// #include <lights_phong_pars_fragment>
varying vec3 vViewPosition;

#if THREE_VRM_THREE_REVISION < 132
  #ifndef FLAT_SHADED
    varying vec3 vNormal;
  #endif
#endif

struct MToonMaterial {
  vec3 diffuseColor;
  vec3 shadeColor;
  float shadingShift;
};

float linearstep( float a, float b, float t ) {
  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );
}

/**
 * Convert NdotL into toon shading factor using shadingShift and shadingToony
 */
float getShading(
  const in float dotNL,
  const in float shadow,
  const in float shadingShift
) {
  float shading = dotNL;
  shading = shading + shadingShift;
  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );
  shading *= shadow;
  return shading;
}

/**
 * Mix diffuseColor and shadeColor using shading factor and light color
 */
vec3 getDiffuse(
  const in MToonMaterial material,
  const in float shading,
  in vec3 lightColor
) {
  #ifdef DEBUG_LITSHADERATE
    return vec3( BRDF_Lambert( shading * lightColor ) );
  #endif

  #if THREE_VRM_THREE_REVISION < 132
    #ifndef PHYSICALLY_CORRECT_LIGHTS
      lightColor *= PI;
    #endif
  #endif

  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );

  // The "comment out if you want to PBR absolutely" line
  #ifdef V0_COMPAT_SHADE
    col = min( col, material.diffuseColor );
  #endif

  return col;
}

// COMPAT: pre-r156 uses a struct GeometricContext
#if THREE_VRM_THREE_REVISION >= 157
  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#else
  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    #if THREE_VRM_THREE_REVISION < 132
      #ifndef PHYSICALLY_CORRECT_LIGHTS
        irradiance *= PI;
      #endif
    #endif

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#endif

#define RE_Direct RE_Direct_MToon
#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon
#define Material_LightProbeLOD( material ) (0)

#include <shadowmap_pars_fragment>
// #include <bumpmap_pars_fragment>

// #include <normalmap_pars_fragment>
#ifdef USE_NORMALMAP

  uniform sampler2D normalMap;
  uniform mat3 normalMapUvTransform;
  uniform vec2 normalScale;

#endif

// COMPAT: USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

  uniform mat3 normalMatrix;

#endif

// COMPAT: USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )

  // Per-Pixel Tangent Space Normal Mapping
  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html

  // three-vrm specific change: it requires \`uv\` as an input in order to support uv scrolls

  // Temporary compat against shader change @ Three.js r126, r151
  #if THREE_VRM_THREE_REVISION >= 151

    mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

      vec3 q0 = dFdx( eye_pos.xyz );
      vec3 q1 = dFdy( eye_pos.xyz );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = surf_norm;

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

      return mat3( T * scale, B * scale, N );

    }

  #elif THREE_VRM_THREE_REVISION >= 126

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = normalize( surf_norm );

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?
      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {
        return surf_norm;
      }

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

    }

  #else

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN ) {

      // Workaround for Adreno 3XX dFd*( vec3 ) bug. See #9988

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      float scale = sign( st1.t * st0.s - st0.t * st1.s ); // we do not care about the magnitude

      vec3 S = ( q0 * st1.t - q1 * st0.t ) * scale;
      vec3 T = ( - q0 * st1.s + q1 * st0.s ) * scale;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?

      if ( length( S ) == 0.0 || length( T ) == 0.0 ) {
        return surf_norm;
      }

      S = normalize( S );
      T = normalize( T );
      vec3 N = normalize( surf_norm );

      #ifdef DOUBLE_SIDED

        // Workaround for Adreno GPUs gl_FrontFacing bug. See #15850 and #10331

        bool frontFacing = dot( cross( S, T ), N ) > 0.0;

        mapN.xy *= ( float( frontFacing ) * 2.0 - 1.0 );

      #else

        mapN.xy *= ( float( gl_FrontFacing ) * 2.0 - 1.0 );

      #endif

      mat3 tsn = mat3( S, T, N );
      return normalize( tsn * mapN );

    }

  #endif

#endif

// #include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// == post correction ==========================================================
void postCorrection() {
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}

// == main procedure ===========================================================
void main() {
  #include <clipping_planes_fragment>

  vec2 uv = vec2(0.5, 0.5);

  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
    uv = vUv;

    float uvAnimMask = 1.0;
    #ifdef USE_UVANIMATIONMASKTEXTURE
      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;
      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;
    #endif

    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;
    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );
    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );
    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;
  #endif

  #ifdef DEBUG_UV
    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
      gl_FragColor = vec4( uv, 0.0, 1.0 );
    #endif
    return;
  #endif

  vec4 diffuseColor = vec4( litFactor, opacity );
  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;

  #include <logdepthbuf_fragment>

  // #include <map_fragment>
  #ifdef USE_MAP
    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;
    vec4 sampledDiffuseColor = texture2D( map, mapUv );
    #ifdef DECODE_VIDEO_TEXTURE
      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
    #endif
    diffuseColor *= sampledDiffuseColor;
  #endif

  // #include <color_fragment>
  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    diffuseColor.rgb *= vColor;
  #endif

  // #include <alphamap_fragment>

  #include <alphatest_fragment>

  // #include <specularmap_fragment>

  // #include <normal_fragment_begin>
  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;

  #ifdef FLAT_SHADED

    vec3 fdx = dFdx( vViewPosition );
    vec3 fdy = dFdy( vViewPosition );
    vec3 normal = normalize( cross( fdx, fdy ) );

  #else

    vec3 normal = normalize( vNormal );

    #ifdef DOUBLE_SIDED

      normal *= faceDirection;

    #endif

  #endif

  #ifdef USE_NORMALMAP

    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;

  #endif

  #ifdef USE_NORMALMAP_TANGENTSPACE

    #ifdef USE_TANGENT

      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn[0] *= faceDirection;
      tbn[1] *= faceDirection;

    #endif

  #endif

  #ifdef USE_CLEARCOAT_NORMALMAP

    #ifdef USE_TANGENT

      mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );

    #endif

    #if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )

      tbn2[0] *= faceDirection;
      tbn2[1] *= faceDirection;

    #endif

  #endif

  // non perturbed normal for clearcoat among others

  vec3 nonPerturbedNormal = normal;

  #ifdef OUTLINE
    normal *= -1.0;
  #endif

  // #include <normal_fragment_maps>

  // COMPAT: USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

    #ifdef FLIP_SIDED

      normal = - normal;

    #endif

    #ifdef DOUBLE_SIDED

      // Temporary compat against shader change @ Three.js r126
      // See: #21205, #21307, #21299
      #if THREE_VRM_THREE_REVISION >= 126

        normal = normal * faceDirection;

      #else

        normal = normal * ( float( gl_FrontFacing ) * 2.0 - 1.0 );

      #endif

    #endif

    normal = normalize( normalMatrix * normal );

  // COMPAT: USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )

    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale;

    // COMPAT: pre-r151
    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )

      normal = normalize( tbn * mapN );

    #else

      // pre-r126
      #if THREE_VRM_THREE_REVISION >= 126

        normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );

      #else

        normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN );

      #endif

    #endif

  #endif

  // #include <emissivemap_fragment>
  #ifdef USE_EMISSIVEMAP
    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;
    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;
  #endif

  #ifdef DEBUG_NORMAL
    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );
    return;
  #endif

  // -- MToon: lighting --------------------------------------------------------
  // accumulation
  // #include <lights_phong_fragment>
  MToonMaterial material;

  material.diffuseColor = diffuseColor.rgb;

  material.shadeColor = shadeColorFactor;
  #ifdef USE_SHADEMULTIPLYTEXTURE
    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;
  #endif

  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    material.shadeColor.rgb *= vColor;
  #endif

  material.shadingShift = shadingShiftFactor;
  #ifdef USE_SHADINGSHIFTTEXTURE
    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;
  #endif

  // #include <lights_fragment_begin>

  // MToon Specific changes:
  // Since we want to take shadows into account of shading instead of irradiance,
  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.

  // COMPAT: pre-r156 uses a struct GeometricContext
  #if THREE_VRM_THREE_REVISION >= 157
    vec3 geometryPosition = - vViewPosition;
    vec3 geometryNormal = normal;
    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    vec3 geometryClearcoatNormal;

    #ifdef USE_CLEARCOAT

      geometryClearcoatNormal = clearcoatNormal;

    #endif
  #else
    GeometricContext geometry;

    geometry.position = - vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    #ifdef USE_CLEARCOAT

      geometry.clearcoatNormal = clearcoatNormal;

    #endif
  #endif

  IncidentLight directLight;

  // since these variables will be used in unrolled loop, we have to define in prior
  float shadow;

  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

    PointLight pointLight;
    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
    PointLightShadow pointLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

      pointLight = pointLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getPointLightInfo( pointLight, geometryPosition, directLight );
      #elif THREE_VRM_THREE_REVISION >= 132
        getPointLightInfo( pointLight, geometry, directLight );
      #else
        getPointDirectLightIrradiance( pointLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
      pointLightShadow = pointLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

    SpotLight spotLight;
    #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
    SpotLightShadow spotLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

      spotLight = spotLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getSpotLightInfo( spotLight, geometryPosition, directLight );
      #elif THREE_VRM_THREE_REVISION >= 132
        getSpotLightInfo( spotLight, geometry, directLight );
      #else
        getSpotDirectLightIrradiance( spotLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      spotLightShadow = spotLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )

    DirectionalLight directionalLight;
    #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    DirectionalLightShadow directionalLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

      directionalLight = directionalLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getDirectionalLightInfo( directionalLight, directLight );
      #elif THREE_VRM_THREE_REVISION >= 132
        getDirectionalLightInfo( directionalLight, geometry, directLight );
      #else
        getDirectionalDirectLightIrradiance( directionalLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      directionalLightShadow = directionalLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

  //   RectAreaLight rectAreaLight;

  //   #pragma unroll_loop_start
  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

  //     rectAreaLight = rectAreaLights[ i ];
  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

  //   }
  //   #pragma unroll_loop_end

  // #endif

  #if defined( RE_IndirectDiffuse )

    vec3 iblIrradiance = vec3( 0.0 );

    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

    // COMPAT: pre-r156 uses a struct GeometricContext
    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES
    #if THREE_VRM_THREE_REVISION >= 157
      #if defined( USE_LIGHT_PROBES )
        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
      #endif
    #elif THREE_VRM_THREE_REVISION >= 133
      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
    #else
      irradiance += getLightProbeIrradiance( lightProbe, geometry );
    #endif

    #if ( NUM_HEMI_LIGHTS > 0 )

      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

        // COMPAT: pre-r156 uses a struct GeometricContext
        #if THREE_VRM_THREE_REVISION >= 157
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
        #elif THREE_VRM_THREE_REVISION >= 133
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
        #else
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry );
        #endif

      }
      #pragma unroll_loop_end

    #endif

  #endif

  // #if defined( RE_IndirectSpecular )

  //   vec3 radiance = vec3( 0.0 );
  //   vec3 clearcoatRadiance = vec3( 0.0 );

  // #endif

  #include <lights_fragment_maps>
  #include <lights_fragment_end>

  // modulation
  #include <aomap_fragment>

  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

  #ifdef DEBUG_LITSHADERATE
    gl_FragColor = vec4( col, diffuseColor.a );
    postCorrection();
    return;
  #endif

  // -- MToon: rim lighting -----------------------------------------
  vec3 viewDir = normalize( vViewPosition );

  #ifndef PHYSICALLY_CORRECT_LIGHTS
    reflectedLight.directSpecular /= PI;
  #endif
  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, 1.0 );

  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );

  #ifdef USE_MATCAPTEXTURE
    {
      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );
      vec3 y = cross( viewDir, x ); // guaranteed to be normalized
      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );
      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;
      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;
      rim += matcapFactor * matcap;
    }
  #endif

  #ifdef USE_RIMMULTIPLYTEXTURE
    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;
  #endif

  col += rimMix * rim;

  // -- MToon: Emission --------------------------------------------------------
  col += totalEmissiveRadiance;

  // #include <envmap_fragment>

  // -- Almost done! -----------------------------------------------------------
  #if defined( OUTLINE )
    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );
  #endif

  #ifdef OPAQUE
    diffuseColor.a = 1.0;
  #endif

  gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
}
`,Zg={None:"none",Normal:"normal",LitShadeRate:"litShadeRate",UV:"uv"},gc={None:"none",WorldCoordinates:"worldCoordinates",ScreenCoordinates:"screenCoordinates"},Qg={3e3:"",3001:"srgb"};function vc(r){return parseInt("160",10)>=152?r.colorSpace:Qg[r.encoding]}var _c=class extends bt{get color(){return this.uniforms.litFactor.value}set color(r){this.uniforms.litFactor.value=r}get map(){return this.uniforms.map.value}set map(r){this.uniforms.map.value=r}get normalMap(){return this.uniforms.normalMap.value}set normalMap(r){this.uniforms.normalMap.value=r}get normalScale(){return this.uniforms.normalScale.value}set normalScale(r){this.uniforms.normalScale.value=r}get emissive(){return this.uniforms.emissive.value}set emissive(r){this.uniforms.emissive.value=r}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(r){this.uniforms.emissiveIntensity.value=r}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(r){this.uniforms.emissiveMap.value=r}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(r){this.uniforms.shadeColorFactor.value=r}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(r){this.uniforms.shadeMultiplyTexture.value=r}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(r){this.uniforms.shadingShiftFactor.value=r}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(r){this.uniforms.shadingShiftTexture.value=r}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(r){this.uniforms.shadingShiftTextureScale.value=r}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(r){this.uniforms.shadingToonyFactor.value=r}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(r){this.uniforms.giEqualizationFactor.value=r}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(r){this.uniforms.matcapFactor.value=r}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(r){this.uniforms.matcapTexture.value=r}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(r){this.uniforms.parametricRimColorFactor.value=r}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(r){this.uniforms.rimMultiplyTexture.value=r}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(r){this.uniforms.rimLightingMixFactor.value=r}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(r){this.uniforms.parametricRimFresnelPowerFactor.value=r}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(r){this.uniforms.parametricRimLiftFactor.value=r}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(r){this.uniforms.outlineWidthMultiplyTexture.value=r}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(r){this.uniforms.outlineWidthFactor.value=r}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(r){this.uniforms.outlineColorFactor.value=r}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(r){this.uniforms.outlineLightingMixFactor.value=r}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(r){this.uniforms.uvAnimationMaskTexture.value=r}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(r){this.uniforms.uvAnimationScrollXOffset.value=r}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(r){this.uniforms.uvAnimationScrollYOffset.value=r}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(r){this.uniforms.uvAnimationRotationPhase.value=r}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(r){this._ignoreVertexColor=r,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(r){this._v0CompatShade=r,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(r){this._debugMode=r,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(r){this._outlineWidthMode=r,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(r){this._isOutline=r,this.needsUpdate=!0}get isMToonMaterial(){return!0}constructor(r={}){var e;super({vertexShader:Jg,fragmentShader:Yg}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=Nu,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=Zg.None,this._outlineWidthMode=gc.None,this._isOutline=!1,r.transparentWithZWrite&&(r.depthWrite=!0),delete r.transparentWithZWrite,r.fog=!0,r.lights=!0,r.clipping=!0,parseInt("160",10)<129&&(r.skinning=r.skinning||!1),parseInt("160",10)<131&&(r.morphTargets=r.morphTargets||!1,r.morphNormals=r.morphNormals||!1),this.uniforms=Ss.merge([Se.common,Se.normalmap,Se.emissivemap,Se.fog,Se.lights,{litFactor:{value:new we(1,1,1)},mapUvTransform:{value:new Ie},colorAlpha:{value:1},normalMapUvTransform:{value:new Ie},shadeColorFactor:{value:new we(.97,.81,.86)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new Ie},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new Ie},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new we(0,0,0)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new Ie},parametricRimColorFactor:{value:new we(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new Ie},rimLightingMixFactor:{value:0},parametricRimFresnelPowerFactor:{value:1},parametricRimLiftFactor:{value:0},emissive:{value:new we(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new Ie},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new Ie},outlineWidthFactor:{value:.5},outlineColorFactor:{value:new we(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new Ie},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},(e=r.uniforms)!==null&&e!==void 0?e:{}]),this.setValues(r),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([t,i])=>`${t}:${i}`),this.matcapTexture?`matcapTextureColorSpace:${vc(this.matcapTexture)}`:"",this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${vc(this.shadeMultiplyTexture)}`:"",this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${vc(this.rimMultiplyTexture)}`:""].join(","),this.onBeforeCompile=t=>{let i=parseInt("160",10),n=Object.entries(Object.assign(Object.assign({},this._generateDefines()),this.defines)).filter(([s,a])=>!!a).map(([s,a])=>`#define ${s} ${a}`).join(`
`)+`
`;t.vertexShader=n+t.vertexShader,t.fragmentShader=n+t.fragmentShader,i<154&&(t.fragmentShader=t.fragmentShader.replace("#include <colorspace_fragment>","#include <encodings_fragment>")),i<132&&(t.fragmentShader=t.fragmentShader.replace("#include <normal_pars_fragment>",""),t.fragmentShader=t.fragmentShader.replace("#include <alphatest_pars_fragment>",""))}}update(r){this._uploadUniformsWorkaround(),this._updateUVAnimation(r)}copy(r){return super.copy(r),this.map=r.map,this.normalMap=r.normalMap,this.emissiveMap=r.emissiveMap,this.shadeMultiplyTexture=r.shadeMultiplyTexture,this.shadingShiftTexture=r.shadingShiftTexture,this.matcapTexture=r.matcapTexture,this.rimMultiplyTexture=r.rimMultiplyTexture,this.outlineWidthMultiplyTexture=r.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=r.uvAnimationMaskTexture,this.normalMapType=r.normalMapType,this.uvAnimationScrollXSpeedFactor=r.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=r.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=r.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=r.ignoreVertexColor,this.v0CompatShade=r.v0CompatShade,this.debugMode=r.debugMode,this.outlineWidthMode=r.outlineWidthMode,this.isOutline=r.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(r){this.uniforms.uvAnimationScrollXOffset.value+=r*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=r*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=r*this.uvAnimationRotationSpeedFactor,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),parseInt("160",10)>=132&&(this.uniforms.alphaTest.value=this.alphaTest),this.uniformsNeedUpdate=!0}_generateDefines(){let r=parseInt("160",10),e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:r,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode==="normal",DEBUG_LITSHADERATE:this._debugMode==="litShadeRate",DEBUG_UV:this._debugMode==="uv",OUTLINE_WIDTH_WORLD:this._isOutline&&this._outlineWidthMode===gc.WorldCoordinates,OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===gc.ScreenCoordinates}}_updateTextureMatrix(r,e){r.value&&(r.value.matrixAutoUpdate&&r.value.updateMatrix(),e.value.copy(r.value.matrix))}},$g={"":3e3,srgb:3001};function e0(r,e){parseInt("160",10)>=152?r.colorSpace=e:r.encoding=$g[e]}var t0=class{get pending(){return Promise.all(this._pendings)}constructor(r,e){this._parser=r,this._materialParams=e,this._pendings=[]}assignPrimitive(r,e){e!=null&&(this._materialParams[r]=e)}assignColor(r,e,t){e!=null&&(this._materialParams[r]=new we().fromArray(e),t&&this._materialParams[r].convertSRGBToLinear())}assignTexture(r,e,t){return kn(this,void 0,void 0,function*(){let i=kn(this,void 0,void 0,function*(){e!=null&&(yield this._parser.assignTexture(this._materialParams,r,e),t&&e0(this._materialParams[r],"srgb"))});return this._pendings.push(i),i})}assignTextureByIndex(r,e,t){return kn(this,void 0,void 0,function*(){return this.assignTexture(r,e!=null?{index:e}:void 0,t)})}},i0=new Set(["1.0","1.0-beta"]),n0=class so{get name(){return so.EXTENSION_NAME}constructor(e,t={}){var i,n,s;this.parser=e,this.renderOrderOffset=(i=t.renderOrderOffset)!==null&&i!==void 0?i:0,this.v0CompatShade=(n=t.v0CompatShade)!==null&&n!==void 0?n:!1,this.debugMode=(s=t.debugMode)!==null&&s!==void 0?s:"none",this._mToonMaterialSet=new Set}beforeRoot(){return kn(this,void 0,void 0,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return kn(this,void 0,void 0,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?_c:null}extendMaterialParams(e,t){let i=this._getMToonExtension(e);return i?this._extendMaterialParams(i,t):null}loadMesh(e){var t;return kn(this,void 0,void 0,function*(){let i=this.parser,n=(t=i.json.meshes)===null||t===void 0?void 0:t[e];if(n==null)throw new Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let s=n.primitives,a=yield i.loadMesh(e);if(s.length===1){let o=a,l=s[0].material;l!=null&&this._setupPrimitive(o,l)}else{let o=a;for(let l=0;l<s.length;l++){let c=o.children[l],h=s[l].material;h!=null&&this._setupPrimitive(c,h)}}return a})}_removeUnlitExtensionIfMToonExists(){this.parser.json.materials?.map((t,i)=>{var n;this._getMToonExtension(i)&&!((n=t.extensions)===null||n===void 0)&&n.KHR_materials_unlit&&delete t.extensions.KHR_materials_unlit})}_getMToonExtension(e){var t,i;let n=(t=this.parser.json.materials)===null||t===void 0?void 0:t[e];if(n==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let s=(i=n.extensions)===null||i===void 0?void 0:i[so.EXTENSION_NAME];if(s==null)return;let a=s.specVersion;if(!i0.has(a)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${so.EXTENSION_NAME} specVersion "${a}"`);return}return s}_extendMaterialParams(e,t){var i;return kn(this,void 0,void 0,function*(){delete t.metalness,delete t.roughness;let n=new t0(this.parser,t);n.assignPrimitive("transparentWithZWrite",e.transparentWithZWrite),n.assignColor("shadeColorFactor",e.shadeColorFactor),n.assignTexture("shadeMultiplyTexture",e.shadeMultiplyTexture,!0),n.assignPrimitive("shadingShiftFactor",e.shadingShiftFactor),n.assignTexture("shadingShiftTexture",e.shadingShiftTexture,!0),n.assignPrimitive("shadingShiftTextureScale",(i=e.shadingShiftTexture)===null||i===void 0?void 0:i.scale),n.assignPrimitive("shadingToonyFactor",e.shadingToonyFactor),n.assignPrimitive("giEqualizationFactor",e.giEqualizationFactor),n.assignColor("matcapFactor",e.matcapFactor),n.assignTexture("matcapTexture",e.matcapTexture,!0),n.assignColor("parametricRimColorFactor",e.parametricRimColorFactor),n.assignTexture("rimMultiplyTexture",e.rimMultiplyTexture,!0),n.assignPrimitive("rimLightingMixFactor",e.rimLightingMixFactor),n.assignPrimitive("parametricRimFresnelPowerFactor",e.parametricRimFresnelPowerFactor),n.assignPrimitive("parametricRimLiftFactor",e.parametricRimLiftFactor),n.assignPrimitive("outlineWidthMode",e.outlineWidthMode),n.assignPrimitive("outlineWidthFactor",e.outlineWidthFactor),n.assignTexture("outlineWidthMultiplyTexture",e.outlineWidthMultiplyTexture,!1),n.assignColor("outlineColorFactor",e.outlineColorFactor),n.assignPrimitive("outlineLightingMixFactor",e.outlineLightingMixFactor),n.assignTexture("uvAnimationMaskTexture",e.uvAnimationMaskTexture,!1),n.assignPrimitive("uvAnimationScrollXSpeedFactor",e.uvAnimationScrollXSpeedFactor),n.assignPrimitive("uvAnimationScrollYSpeedFactor",e.uvAnimationScrollYSpeedFactor),n.assignPrimitive("uvAnimationRotationSpeedFactor",e.uvAnimationRotationSpeedFactor),n.assignPrimitive("v0CompatShade",this.v0CompatShade),n.assignPrimitive("debugMode",this.debugMode),yield n.pending})}_setupPrimitive(e,t){let i=this._getMToonExtension(t);if(i){let n=this._parseRenderOrder(i);e.renderOrder=n+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_generateOutline(e){let t=e.material;if(!(t instanceof _c)||t.outlineWidthMode==="none"||t.outlineWidthFactor<=0)return;e.material=[t];let i=t.clone();i.name+=" (Outline)",i.isOutline=!0,i.side=Lt,e.material.push(i);let n=e.geometry,s=n.index?n.index.count:n.attributes.position.count/3;n.addGroup(0,s,0),n.addGroup(0,s,1)}_addToMaterialSet(e){let t=e.material,i=new Set;Array.isArray(t)?t.forEach(n=>i.add(n)):i.add(t);for(let n of i)n instanceof _c&&this._mToonMaterialSet.add(n)}_parseRenderOrder(e){var t;return(e.transparentWithZWrite?0:19)+((t=e.renderQueueOffsetNumber)!==null&&t!==void 0?t:0)}};n0.EXTENSION_NAME="VRMC_materials_mtoon";function r0(r,e,t,i){function n(s){return s instanceof t?s:new t(function(a){a(s)})}return new(t||(t=Promise))(function(s,a){function o(h){try{c(i.next(h))}catch(u){a(u)}}function l(h){try{c(i.throw(h))}catch(u){a(u)}}function c(h){h.done?s(h.value):n(h.value).then(o,l)}c((i=i.apply(r,e||[])).next())})}var s0=class wc{get name(){return wc.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return r0(this,void 0,void 0,function*(){let i=this._getHDREmissiveMultiplierExtension(e);if(i==null)return;console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead.");let n=i.emissiveMultiplier;t.emissiveIntensity=n})}_getHDREmissiveMultiplierExtension(e){var t,i;let n=(t=this.parser.json.materials)===null||t===void 0?void 0:t[e];if(n==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${e}] of glTF but the material doesn't exist`);return}let s=(i=n.extensions)===null||i===void 0?void 0:i[wc.EXTENSION_NAME];if(s!=null)return s}};s0.EXTENSION_NAME="VRMC_materials_hdr_emissiveMultiplier";var _n=new y,xc=class extends yt{constructor(r){super(),this._attrPosition=new je(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(Qa);let e=new Ze;e.setAttribute("position",this._attrPosition);let t=new qi({color:16711935,depthTest:!1,depthWrite:!1});this._line=new pn(e,t),this.add(this._line),this.constraint=r}updateMatrixWorld(r){_n.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,_n.x,_n.y,_n.z),this.constraint.source&&_n.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,_n.x,_n.y,_n.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(r)}};function Ed(r,e){return e.set(r.elements[12],r.elements[13],r.elements[14])}var a0=new y,o0=new y;function l0(r,e){return r.decompose(a0,e,o0),e}function ao(r){return r.invert?r.invert():r.inverse(),r}var Cc=class{constructor(r,e){this.destination=r,this.source=e,this.weight=1}},c0=new y,h0=new y,u0=new y,d0=new Re,p0=new Re,m0=new Re,f0=class extends Cc{get aimAxis(){return this._aimAxis}set aimAxis(r){this._aimAxis=r,this._v3AimAxis.set(r==="PositiveX"?1:r==="NegativeX"?-1:0,r==="PositiveY"?1:r==="NegativeY"?-1:0,r==="PositiveZ"?1:r==="NegativeZ"?-1:0)}get dependencies(){let r=new Set([this.source]);return this.destination.parent&&r.add(this.destination.parent),r}constructor(r,e){super(r,e),this._aimAxis="PositiveX",this._v3AimAxis=new y(1,0,0),this._dstRestQuat=new Re}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let r=d0.identity(),e=p0.identity();this.destination.parent&&(l0(this.destination.parent.matrixWorld,r),ao(e.copy(r)));let t=c0.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(r),i=Ed(this.source.matrixWorld,h0).sub(Ed(this.destination.matrixWorld,u0)).normalize(),n=m0.setFromUnitVectors(t,i).premultiply(e).multiply(r).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(n,this.weight)}};function Td(r,e,t,i){function n(s){return s instanceof t?s:new t(function(a){a(s)})}return new(t||(t=Promise))(function(s,a){function o(h){try{c(i.next(h))}catch(u){a(u)}}function l(h){try{c(i.throw(h))}catch(u){a(u)}}function c(h){h.done?s(h.value):n(h.value).then(o,l)}c((i=i.apply(r,e||[])).next())})}function g0(r,e){let t=[r],i=r.parent;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(n=>{e(n)})}var v0=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(r){this._constraints.add(r);let e=this._objectConstraintsMap.get(r.destination);e==null&&(e=new Set,this._objectConstraintsMap.set(r.destination,e)),e.add(r)}deleteConstraint(r){this._constraints.delete(r),this._objectConstraintsMap.get(r.destination).delete(r)}setInitState(){let r=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,r,e,i=>i.setInitState())}update(){let r=new Set,e=new Set;for(let t of this._constraints)this._processConstraint(t,r,e,i=>i.update())}_processConstraint(r,e,t,i){if(t.has(r))return;if(e.has(r))throw new Error("VRMNodeConstraintManager: Circular dependency detected while updating constraints");e.add(r);let n=r.dependencies;for(let s of n)g0(s,a=>{let o=this._objectConstraintsMap.get(a);if(o)for(let l of o)this._processConstraint(l,e,t,i)});i(r),t.add(r)}},_0=new Re,x0=new Re,y0=class extends Cc{get dependencies(){return new Set([this.source])}constructor(r,e){super(r,e),this._dstRestQuat=new Re,this._invSrcRestQuat=new Re}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),ao(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let r=_0.copy(this._invSrcRestQuat).multiply(this.source.quaternion),e=x0.copy(this._dstRestQuat).multiply(r);this.destination.quaternion.copy(this._dstRestQuat).slerp(e,this.weight)}},A0=new y,M0=new Re,S0=new Re,E0=class extends Cc{get rollAxis(){return this._rollAxis}set rollAxis(r){this._rollAxis=r,this._v3RollAxis.set(r==="X"?1:0,r==="Y"?1:0,r==="Z"?1:0)}get dependencies(){return new Set([this.source])}constructor(r,e){super(r,e),this._rollAxis="X",this._v3RollAxis=new y(1,0,0),this._dstRestQuat=new Re,this._invDstRestQuat=new Re,this._invSrcRestQuatMulDstRestQuat=new Re}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),ao(this._invDstRestQuat.copy(this._dstRestQuat)),ao(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let r=M0.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),e=A0.copy(this._v3RollAxis).applyQuaternion(r),t=S0.setFromUnitVectors(e,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(r);this.destination.quaternion.copy(this._dstRestQuat).slerp(t,this.weight)}},T0=new Set(["1.0","1.0-beta"]),b0=class Bs{get name(){return Bs.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return Td(this,void 0,void 0,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(e){var t;return Td(this,void 0,void 0,function*(){let i=this.parser.json;if(((t=i.extensionsUsed)===null||t===void 0?void 0:t.indexOf(Bs.EXTENSION_NAME))===-1)return null;let n=new v0,s=yield this.parser.getDependencies("node");return s.forEach((a,o)=>{var l;let c=i.nodes[o],h=(l=c?.extensions)===null||l===void 0?void 0:l[Bs.EXTENSION_NAME];if(h==null)return;let u=h.specVersion;if(!T0.has(u)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${Bs.EXTENSION_NAME} specVersion "${u}"`);return}let d=h.constraint;if(d.roll!=null){let p=this._importRollConstraint(a,s,d.roll);n.addConstraint(p)}else if(d.aim!=null){let p=this._importAimConstraint(a,s,d.aim);n.addConstraint(p)}else if(d.rotation!=null){let p=this._importRotationConstraint(a,s,d.rotation);n.addConstraint(p)}}),e.scene.updateMatrixWorld(),n.setInitState(),n})}_importRollConstraint(e,t,i){let{source:n,rollAxis:s,weight:a}=i,o=t[n],l=new E0(e,o);if(s!=null&&(l.rollAxis=s),a!=null&&(l.weight=a),this.helperRoot){let c=new xc(l);this.helperRoot.add(c)}return l}_importAimConstraint(e,t,i){let{source:n,aimAxis:s,weight:a}=i,o=t[n],l=new f0(e,o);if(s!=null&&(l.aimAxis=s),a!=null&&(l.weight=a),this.helperRoot){let c=new xc(l);this.helperRoot.add(c)}return l}_importRotationConstraint(e,t,i){let{source:n,weight:s}=i,a=t[n],o=new y0(e,a);if(s!=null&&(o.weight=s),this.helperRoot){let l=new xc(o);this.helperRoot.add(l)}return o}};b0.EXTENSION_NAME="VRMC_node_constraint";var Vd=class{},yc=new y,Nr=new y,zd=class extends Vd{get type(){return"capsule"}constructor(r){var e,t,i;super(),this.offset=(e=r?.offset)!==null&&e!==void 0?e:new y(0,0,0),this.tail=(t=r?.tail)!==null&&t!==void 0?t:new y(0,0,0),this.radius=(i=r?.radius)!==null&&i!==void 0?i:0}calculateCollision(r,e,t,i){yc.copy(this.offset).applyMatrix4(r),Nr.copy(this.tail).applyMatrix4(r),Nr.sub(yc);let n=Nr.lengthSq();i.copy(e).sub(yc);let s=Nr.dot(i);s<=0||(n<=s||Nr.multiplyScalar(s/n),i.sub(Nr));let a=t+this.radius,o=i.length()-a;return i.normalize(),o}},kd=class extends Vd{get type(){return"sphere"}constructor(r){var e,t;super(),this.offset=(e=r?.offset)!==null&&e!==void 0?e:new y(0,0,0),this.radius=(t=r?.radius)!==null&&t!==void 0?t:0}calculateCollision(r,e,t,i){i.copy(this.offset).applyMatrix4(r),i.negate().add(e);let n=t+this.radius,s=i.length()-n;return i.normalize(),s}},Li=new y,w0=class extends Ze{constructor(r){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new y,this._currentTail=new y,this._shape=r,this._attrPos=new je(new Float32Array(396),3),this.setAttribute("position",this._attrPos),this._attrIndex=new je(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let r=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,r=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),r=!0);let t=Li.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(t)>1e-10&&(this._currentTail.copy(t),r=!0),r&&this._buildPosition()}_buildPosition(){Li.copy(this._currentTail).sub(this._currentOffset);let r=Li.length()/this._currentRadius;for(let i=0;i<=16;i++){let n=i/16*Math.PI;this._attrPos.setXYZ(i,-Math.sin(n),-Math.cos(n),0),this._attrPos.setXYZ(17+i,r+Math.sin(n),Math.cos(n),0),this._attrPos.setXYZ(34+i,-Math.sin(n),0,-Math.cos(n)),this._attrPos.setXYZ(51+i,r+Math.sin(n),0,Math.cos(n))}for(let i=0;i<32;i++){let n=i/16*Math.PI;this._attrPos.setXYZ(68+i,0,Math.sin(n),Math.cos(n)),this._attrPos.setXYZ(100+i,r,Math.sin(n),Math.cos(n))}let e=Math.atan2(Li.y,Math.sqrt(Li.x*Li.x+Li.z*Li.z)),t=-Math.atan2(Li.z,Li.x);this.rotateZ(e),this.rotateY(t),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let r=0;r<34;r++){let e=(r+1)%34;this._attrIndex.setXY(r*2,r,e),this._attrIndex.setXY(68+r*2,34+r,34+e)}for(let r=0;r<32;r++){let e=(r+1)%32;this._attrIndex.setXY(136+r*2,68+r,68+e),this._attrIndex.setXY(200+r*2,100+r,100+e)}this._attrIndex.needsUpdate=!0}},C0=class extends Ze{constructor(r){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new y,this._shape=r,this._attrPos=new je(new Float32Array(288),3),this.setAttribute("position",this._attrPos),this._attrIndex=new je(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let r=!1,e=this._shape.radius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,r=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),r=!0),r&&this._buildPosition()}_buildPosition(){for(let r=0;r<32;r++){let e=r/16*Math.PI;this._attrPos.setXYZ(r,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+r,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+r,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let r=0;r<32;r++){let e=(r+1)%32;this._attrIndex.setXY(r*2,r,e),this._attrIndex.setXY(64+r*2,32+r,32+e),this._attrIndex.setXY(128+r*2,64+r,64+e)}this._attrIndex.needsUpdate=!0}},R0=new y,bd=class extends yt{constructor(r){if(super(),this.matrixAutoUpdate=!1,this.collider=r,this.collider.shape instanceof kd)this._geometry=new C0(this.collider.shape);else if(this.collider.shape instanceof zd)this._geometry=new w0(this.collider.shape);else throw new Error("VRMSpringBoneColliderHelper: Unknown collider shape type detected");let e=new qi({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Un(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(r){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=R0.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(r)}},B0=class extends Ze{constructor(r){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new y,this._springBone=r,this._attrPos=new je(new Float32Array(294),3),this.setAttribute("position",this._attrPos),this._attrIndex=new je(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let r=!1,e=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==e&&(this._currentRadius=e,r=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),r=!0),r&&this._buildPosition()}_buildPosition(){for(let r=0;r<32;r++){let e=r/16*Math.PI;this._attrPos.setXYZ(r,Math.cos(e),Math.sin(e),0),this._attrPos.setXYZ(32+r,0,Math.cos(e),Math.sin(e)),this._attrPos.setXYZ(64+r,Math.sin(e),0,Math.cos(e))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let r=0;r<32;r++){let e=(r+1)%32;this._attrIndex.setXY(r*2,r,e),this._attrIndex.setXY(64+r*2,32+r,32+e),this._attrIndex.setXY(128+r*2,64+r,64+e)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},P0=new y,L0=class extends yt{constructor(r){super(),this.matrixAutoUpdate=!1,this.springBone=r,this._geometry=new B0(this.springBone);let e=new qi({color:16776960,depthTest:!1,depthWrite:!1});this._line=new Un(this._geometry,e),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(r){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let e=this.matrix.elements;this._geometry.worldScale=P0.set(e[0],e[1],e[2]).length(),this._geometry.update(),super.updateMatrixWorld(r)}},wd=class extends ht{constructor(r){super(),this.shape=r}},I0=new Ce;function Wd(r){return r.invert?r.invert():r.getInverse(I0.copy(r)),r}var D0=class{get inverse(){return this._shouldUpdateInverse&&(this._inverseCache.copy(this.matrix),Wd(this._inverseCache),this._shouldUpdateInverse=!1),this._inverseCache}constructor(r){this._inverseCache=new Ce,this._shouldUpdateInverse=!0,this.matrix=r;let e={set:(t,i,n)=>(this._shouldUpdateInverse=!0,t[i]=n,!0)};this._originalElements=r.elements,r.elements=new Proxy(r.elements,e)}revert(){this.matrix.elements=this._originalElements}},O0=new Ce,Qi=new y,Cs=new y,N0=new y,Ur=new y,Cd=new y,Rs=new y,Rd=new Re,Fr=new Ce,U0=new Ce,F0=class{get center(){return this._center}set center(r){var e;!((e=this._center)===null||e===void 0)&&e.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=r,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new D0(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:O0}constructor(r,e,t={},i=[]){var n,s,a,o,l,c;this._currentTail=new y,this._prevTail=new y,this._boneAxis=new y,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new Ce,this._initialLocalRotation=new Re,this._initialLocalChildPosition=new y,this.bone=r,this.bone.matrixAutoUpdate=!1,this.child=e,this.settings={hitRadius:(n=t.hitRadius)!==null&&n!==void 0?n:0,stiffness:(s=t.stiffness)!==null&&s!==void 0?s:1,gravityPower:(a=t.gravityPower)!==null&&a!==void 0?a:0,gravityDir:(l=(o=t.gravityDir)===null||o===void 0?void 0:o.clone())!==null&&l!==void 0?l:new y(0,-1,0),dragForce:(c=t.dragForce)!==null&&c!==void 0?c:.4},this.colliderGroups=i}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let r=this._getMatrixWorldToCenter(Fr);this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(r),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let r=this._getMatrixWorldToCenter(Fr);this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(r),this._prevTail.copy(this._currentTail)}update(r){if(r<=0)return;this._calcWorldSpaceBoneLength(),Ur.setFromMatrixPosition(this.bone.matrixWorld);let e=this._getMatrixWorldToCenter(Fr);Cd.copy(Ur).applyMatrix4(e);let t=Rd.setFromRotationMatrix(e),i=U0.copy(e).multiply(this._parentMatrixWorld),n=Cs.copy(this._boneAxis).applyMatrix4(this._initialLocalMatrix).applyMatrix4(i).sub(Cd).normalize(),s=N0.copy(this.settings.gravityDir).applyQuaternion(t).normalize(),a=this._getMatrixCenterToWorld(Fr);Rs.copy(this._currentTail).add(Qi.copy(this._currentTail).sub(this._prevTail).multiplyScalar(1-this.settings.dragForce)).add(Qi.copy(n).multiplyScalar(this.settings.stiffness*r)).add(Qi.copy(s).multiplyScalar(this.settings.gravityPower*r)).applyMatrix4(a),Rs.sub(Ur).normalize().multiplyScalar(this._worldSpaceBoneLength).add(Ur),this._collision(Rs),e=this._getMatrixWorldToCenter(Fr),this._prevTail.copy(this._currentTail),this._currentTail.copy(Qi.copy(Rs).applyMatrix4(e));let o=Wd(Fr.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix)),l=Rd.setFromUnitVectors(this._boneAxis,Qi.copy(Rs).applyMatrix4(o).normalize());this.bone.quaternion.copy(this._initialLocalRotation).multiply(l),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(r){this.colliderGroups.forEach(e=>{e.colliders.forEach(t=>{let i=t.shape.calculateCollision(t.matrixWorld,r,this.settings.hitRadius,Qi);i<0&&(r.add(Qi.multiplyScalar(-i)),r.sub(Ur).normalize().multiplyScalar(this._worldSpaceBoneLength).add(Ur))})})}_calcWorldSpaceBoneLength(){Qi.setFromMatrixPosition(this.bone.matrixWorld),this.child?Cs.setFromMatrixPosition(this.child.matrixWorld):(Cs.copy(this._initialLocalChildPosition),Cs.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=Qi.sub(Cs).length()}_getMatrixCenterToWorld(r){return this._center?r.copy(this._center.matrixWorld):r.identity(),r}_getMatrixWorldToCenter(r){return this._center?r.copy(this._center.userData.inverseCacheProxy.inverse):r.identity(),r}};function no(r,e,t,i){function n(s){return s instanceof t?s:new t(function(a){a(s)})}return new(t||(t=Promise))(function(s,a){function o(h){try{c(i.next(h))}catch(u){a(u)}}function l(h){try{c(i.throw(h))}catch(u){a(u)}}function c(h){h.done?s(h.value):n(h.value).then(o,l)}c((i=i.apply(r,e||[])).next())})}function H0(r,e){let t=[],i=r;for(;i!==null;)t.unshift(i),i=i.parent;t.forEach(n=>{e(n)})}function Xd(r,e){r.children.forEach(t=>{e(t)||Xd(t,e)})}var Bd=class{constructor(){this._joints=new Set,this._objectSpringBonesMap=new Map}get joints(){return this._joints}get springBones(){return console.warn("VRMSpringBoneManager: springBones is deprecated. use joints instead."),this._joints}get colliderGroups(){let r=new Set;return this._joints.forEach(e=>{e.colliderGroups.forEach(t=>{r.add(t)})}),Array.from(r)}get colliders(){let r=new Set;return this.colliderGroups.forEach(e=>{e.colliders.forEach(t=>{r.add(t)})}),Array.from(r)}addJoint(r){this._joints.add(r);let e=this._objectSpringBonesMap.get(r.bone);e==null&&(e=new Set,this._objectSpringBonesMap.set(r.bone,e)),e.add(r)}addSpringBone(r){console.warn("VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead."),this.addJoint(r)}deleteJoint(r){this._joints.delete(r),this._objectSpringBonesMap.get(r.bone).delete(r)}deleteSpringBone(r){console.warn("VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead."),this.deleteJoint(r)}setInitState(){let r=new Set,e=new Set,t=new Set;for(let i of this._joints)this._processSpringBone(i,r,e,t,n=>n.setInitState())}reset(){let r=new Set,e=new Set,t=new Set;for(let i of this._joints)this._processSpringBone(i,r,e,t,n=>n.reset())}update(r){let e=new Set,t=new Set,i=new Set;for(let n of this._joints)this._processSpringBone(n,e,t,i,s=>s.update(r)),Xd(n.bone,s=>{var a,o;return((o=(a=this._objectSpringBonesMap.get(s))===null||a===void 0?void 0:a.size)!==null&&o!==void 0?o:0)>0?!0:(s.updateWorldMatrix(!1,!1),!1)})}_processSpringBone(r,e,t,i,n){if(t.has(r))return;if(e.has(r))throw new Error("VRMSpringBoneManager: Circular dependency detected while updating springbones");e.add(r);let s=this._getDependencies(r);for(let a of s)H0(a,o=>{let l=this._objectSpringBonesMap.get(o);if(l)for(let c of l)this._processSpringBone(c,e,t,i,n);else i.has(o)||(o.updateWorldMatrix(!1,!1),i.add(o))});r.bone.updateMatrix(),r.bone.updateWorldMatrix(!1,!1),n(r),i.add(r.bone),t.add(r)}_getDependencies(r){let e=new Set,t=r.bone.parent;return t&&e.add(t),r.colliderGroups.forEach(i=>{i.colliders.forEach(n=>{e.add(n)})}),e}},G0=new Set(["1.0","1.0-beta"]),V0=class Ps{get name(){return Ps.EXTENSION_NAME}constructor(e,t){this.parser=e,this.jointHelperRoot=t?.jointHelperRoot,this.colliderHelperRoot=t?.colliderHelperRoot}afterRoot(e){return no(this,void 0,void 0,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return no(this,void 0,void 0,function*(){let t=yield this._v1Import(e);return t??(yield this._v0Import(e))??null})}_v1Import(e){var t,i,n,s,a;return no(this,void 0,void 0,function*(){let o=e.parser.json;if(((t=o.extensionsUsed)===null||t===void 0?void 0:t.indexOf(Ps.EXTENSION_NAME))===-1)return null;let l=new Bd,c=yield e.parser.getDependencies("node"),h=(i=o.extensions)===null||i===void 0?void 0:i[Ps.EXTENSION_NAME];if(!h)return null;let u=h.specVersion;if(!G0.has(u))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Ps.EXTENSION_NAME} specVersion "${u}"`),null;let d=(n=h.colliders)===null||n===void 0?void 0:n.map((m,g)=>{var f,x,v,_,M;let E=c[m.node],S=m.shape;if(S.sphere)return this._importSphereCollider(E,{offset:new y().fromArray((f=S.sphere.offset)!==null&&f!==void 0?f:[0,0,0]),radius:(x=S.sphere.radius)!==null&&x!==void 0?x:0});if(S.capsule)return this._importCapsuleCollider(E,{offset:new y().fromArray((v=S.capsule.offset)!==null&&v!==void 0?v:[0,0,0]),radius:(_=S.capsule.radius)!==null&&_!==void 0?_:0,tail:new y().fromArray((M=S.capsule.tail)!==null&&M!==void 0?M:[0,0,0])});throw new Error(`VRMSpringBoneLoaderPlugin: The collider #${g} has no valid shape`)}),p=(s=h.colliderGroups)===null||s===void 0?void 0:s.map((m,g)=>{var f;return{colliders:((f=m.colliders)!==null&&f!==void 0?f:[]).map(x=>{let v=d?.[x];if(v==null)throw new Error(`VRMSpringBoneLoaderPlugin: The colliderGroup #${g} attempted to use a collider #${x} but not found`);return v}),name:m.name}});return(a=h.springs)===null||a===void 0||a.forEach((m,g)=>{var f;let x=m.joints,v=(f=m.colliderGroups)===null||f===void 0?void 0:f.map(E=>{let S=p?.[E];if(S==null)throw new Error(`VRMSpringBoneLoaderPlugin: The spring #${g} attempted to use a colliderGroup ${E} but not found`);return S}),_=m.center!=null?c[m.center]:void 0,M;x.forEach(E=>{if(M){let S=M.node,b=c[S],B=E.node,L=c[B],z={hitRadius:M.hitRadius,dragForce:M.dragForce,gravityPower:M.gravityPower,stiffness:M.stiffness,gravityDir:M.gravityDir!=null?new y().fromArray(M.gravityDir):void 0},Z=this._importJoint(b,L,z,v);_&&(Z.center=_),l.addJoint(Z)}M=E})}),l.setInitState(),l})}_v0Import(e){var t,i,n;return no(this,void 0,void 0,function*(){let s=e.parser.json;if(((t=s.extensionsUsed)===null||t===void 0?void 0:t.indexOf("VRM"))===-1)return null;let a=(i=s.extensions)===null||i===void 0?void 0:i.VRM,o=a?.secondaryAnimation;if(!o)return null;let l=o?.boneGroups;if(!l)return null;let c=new Bd,h=yield e.parser.getDependencies("node"),u=(n=o.colliderGroups)===null||n===void 0?void 0:n.map(d=>{var p;let m=h[d.node];return{colliders:((p=d.colliders)!==null&&p!==void 0?p:[]).map((g,f)=>{var x,v,_;let M=new y(0,0,0);return g.offset&&M.set((x=g.offset.x)!==null&&x!==void 0?x:0,(v=g.offset.y)!==null&&v!==void 0?v:0,g.offset.z?-g.offset.z:0),this._importSphereCollider(m,{offset:M,radius:(_=g.radius)!==null&&_!==void 0?_:0})})}});return l?.forEach((d,p)=>{let m=d.bones;m&&m.forEach(g=>{var f,x,v,_;let M=h[g],E=new y;d.gravityDir?E.set((f=d.gravityDir.x)!==null&&f!==void 0?f:0,(x=d.gravityDir.y)!==null&&x!==void 0?x:0,(v=d.gravityDir.z)!==null&&v!==void 0?v:0):E.set(0,-1,0);let S=d.center!=null?h[d.center]:void 0,b={hitRadius:d.hitRadius,dragForce:d.dragForce,gravityPower:d.gravityPower,stiffness:d.stiffiness,gravityDir:E},B=(_=d.colliderGroups)===null||_===void 0?void 0:_.map(L=>{let z=u?.[L];if(z==null)throw new Error(`VRMSpringBoneLoaderPlugin: The spring #${p} attempted to use a colliderGroup ${L} but not found`);return z});M.traverse(L=>{var z;let Z=(z=L.children[0])!==null&&z!==void 0?z:null,U=this._importJoint(L,Z,b,B);S&&(U.center=S),c.addJoint(U)})})}),e.scene.updateMatrixWorld(),c.setInitState(),c})}_importJoint(e,t,i,n){let s=new F0(e,t,i,n);if(this.jointHelperRoot){let a=new L0(s);this.jointHelperRoot.add(a),a.renderOrder=this.jointHelperRoot.renderOrder}return s}_importSphereCollider(e,t){let{offset:i,radius:n}=t,s=new kd({offset:i,radius:n}),a=new wd(s);if(e.add(a),this.colliderHelperRoot){let o=new bd(a);this.colliderHelperRoot.add(o),o.renderOrder=this.colliderHelperRoot.renderOrder}return a}_importCapsuleCollider(e,t){let{offset:i,radius:n,tail:s}=t,a=new zd({offset:i,radius:n,tail:s}),o=new wd(a);if(e.add(o),this.colliderHelperRoot){let l=new bd(o);this.colliderHelperRoot.add(l),l.renderOrder=this.colliderHelperRoot.renderOrder}return o}};V0.EXTENSION_NAME="VRMC_springBone";function Pd(r){if(Object.values(r).forEach(e=>{e?.isTexture&&e.dispose()}),r.isShaderMaterial){let e=r.uniforms;e&&Object.values(e).forEach(t=>{let i=t.value;i?.isTexture&&i.dispose()})}r.dispose()}function z0(r){let e=r.geometry;e&&e.dispose();let t=r.skeleton;t&&t.dispose();let i=r.material;i&&(Array.isArray(i)?i.forEach(n=>Pd(n)):i&&Pd(i))}function k0(r){r.traverse(z0)}function W0(r){let e=new Map;r.traverse(t=>{if(t.type!=="SkinnedMesh")return;let i=t,n=i.geometry.getAttribute("skinIndex"),s=e.get(n);if(!s){let a=[],o=[],l={},c=n.array;for(let h=0;h<c.length;h++){let u=c[h];l[u]===void 0&&(l[u]=a.length,a.push(i.skeleton.bones[u]),o.push(i.skeleton.boneInverses[u])),c[h]=l[u]}n.copyArray(c),n.needsUpdate=!0,s=new Nn(a,o),e.set(n,s)}i.bind(s,new Ce)})}function X0(r){let e=new Map;r.traverse(t=>{var i,n,s,a;if(!t.isMesh)return;let o=t,l=o.geometry,c=l.index;if(c==null)return;let h=e.get(l);if(h!=null){o.geometry=h;return}let u=new Ze;u.name=l.name,u.morphTargetsRelative=l.morphTargetsRelative,l.groups.forEach(g=>{u.addGroup(g.start,g.count,g.materialIndex)}),u.boundingBox=(n=(i=l.boundingBox)===null||i===void 0?void 0:i.clone())!==null&&n!==void 0?n:null,u.boundingSphere=(a=(s=l.boundingSphere)===null||s===void 0?void 0:s.clone())!==null&&a!==void 0?a:null,u.setDrawRange(l.drawRange.start,l.drawRange.count),u.userData=l.userData,e.set(l,u);let d=[],p=[];{let g=c.array,f=new g.constructor(g.length),x=0;for(let v=0;v<g.length;v++){let _=g[v],M=d[_];M==null&&(d[_]=x,p[x]=_,M=x,x++),f[v]=M}u.setIndex(new je(f,1,!1))}Object.keys(l.attributes).forEach(g=>{let f=l.attributes[g];if(f.isInterleavedBufferAttribute)throw new Error("removeUnnecessaryVertices: InterleavedBufferAttribute is not supported");let x=f.array,{itemSize:v,normalized:_}=f,M=new x.constructor(p.length*v);p.forEach((E,S)=>{for(let b=0;b<v;b++)M[S*v+b]=x[E*v+b]}),u.setAttribute(g,new je(M,v,_))});let m=!0;Object.keys(l.morphAttributes).forEach(g=>{u.morphAttributes[g]=[];let f=l.morphAttributes[g];for(let x=0;x<f.length;x++){let v=f[x];if(v.isInterleavedBufferAttribute)throw new Error("removeUnnecessaryVertices: InterleavedBufferAttribute is not supported");let _=v.array,{itemSize:M,normalized:E}=v,S=new _.constructor(p.length*M);p.forEach((b,B)=>{for(let L=0;L<M;L++)S[B*M+L]=_[b*M+L]}),m=m&&S.every(b=>b===0),u.morphAttributes[g][x]=new je(S,M,E)}}),m&&(u.morphAttributes={}),o.geometry=u}),Array.from(e.keys()).forEach(t=>{t.dispose()})}function j0(r){var e;((e=r.meta)===null||e===void 0?void 0:e.metaVersion)==="0"&&(r.scene.rotation.y=Math.PI)}var oo=class{constructor(){}};oo.deepDispose=k0;oo.removeUnnecessaryJoints=W0;oo.removeUnnecessaryVertices=X0;oo.rotateVRM0=j0;/*! Bundled license information:

@pixiv/three-vrm/lib/three-vrm.module.js:
  (*!
   * @pixiv/three-vrm v2.1.0
   * VRM file loader for three.js.
   *
   * Copyright (c) 2019-2024 pixiv Inc.
   * @pixiv/three-vrm is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
  (*!
   * @pixiv/three-vrm-core v2.1.0
   * The implementation of core features of VRM, for @pixiv/three-vrm
   *
   * Copyright (c) 2020-2024 pixiv Inc.
   * @pixiv/three-vrm-core is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)

@pixiv/three-vrm/lib/three-vrm.module.js:
  (*!
   * @pixiv/three-vrm-materials-mtoon v2.1.0
   * MToon (toon material) module for @pixiv/three-vrm
   *
   * Copyright (c) 2020-2024 pixiv Inc.
   * @pixiv/three-vrm-materials-mtoon is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)

@pixiv/three-vrm/lib/three-vrm.module.js:
  (*!
   * @pixiv/three-vrm-materials-hdr-emissive-multiplier v2.1.0
   * Support VRMC_hdr_emissiveMultiplier for @pixiv/three-vrm
   *
   * Copyright (c) 2020-2024 pixiv Inc.
   * @pixiv/three-vrm-materials-hdr-emissive-multiplier is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)

@pixiv/three-vrm/lib/three-vrm.module.js:
  (*!
   * @pixiv/three-vrm-materials-v0compat v2.1.0
   * VRM0.0 materials compatibility layer plugin for @pixiv/three-vrm
   *
   * Copyright (c) 2020-2024 pixiv Inc.
   * @pixiv/three-vrm-materials-v0compat is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)

@pixiv/three-vrm/lib/three-vrm.module.js:
  (*!
   * @pixiv/three-vrm-node-constraint v2.1.0
   * Node constraint module for @pixiv/three-vrm
   *
   * Copyright (c) 2020-2024 pixiv Inc.
   * @pixiv/three-vrm-node-constraint is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)

@pixiv/three-vrm/lib/three-vrm.module.js:
  (*!
   * @pixiv/three-vrm-springbone v2.1.0
   * Spring bone module for @pixiv/three-vrm
   *
   * Copyright (c) 2020-2024 pixiv Inc.
   * @pixiv/three-vrm-springbone is distributed under MIT License
   * https://github.com/pixiv/three-vrm/blob/release/LICENSE
   *)
*/function Wn(){let r=new Ld;return typeof Image>"u"&&r.register(e=>({name:"EXT_texture_webp",loadTexture(t){let i=e.json.textures[t].extensions?.EXT_texture_webp;return i?e.loadTextureImage(t,i.source,e.textureLoader).catch(n=>{if(e.json.extensionsRequired?.includes("EXT_texture_webp"))throw n;return e.loadTexture(t)}):null}})),r}import{sceneBuffer as q0,streetBoot as K0}from"./street-boot.js?v=roof-2";function J0(r){let e=r.geometry,t=e.morphAttributes.position;if(!e.morphTargetsRelative||!t?.length||Object.keys(e.morphAttributes).length!==1)return;function i(c){let h=new Float32Array(c.count*3);for(let u=0,d=0;u<c.count;u++)h[d++]=c.getX(u),h[d++]=c.getY(u),h[d++]=c.getZ(u);return h}let n=i(e.attributes.position),s=new je(n.slice(),3).setUsage(Qa),a=new Ze;a.setIndex(e.index);for(let[c,h]of Object.entries(e.attributes))a.setAttribute(c,h);a.setAttribute("position",s),a.groups=e.groups,r.geometry=a;let o=[],l=new Float32Array(t.length).fill(NaN);return()=>{let c=r.morphTargetInfluences;if(!l.every((h,u)=>h===Math.fround(c[u]))){l.set(c),s.array.set(n);for(let h=0;h<c.length;h++){let u=c[h];if(!u)continue;if(!o[h]){let m=i(t[h]),g=0,f=m.length;for(;g<f&&m[g]===0;)g++;for(;f>g&&m[f-1]===0;)f--;o[h]={begin:g,values:m.slice(g,f)}}let{begin:d,values:p}=o[h];for(let m=0;m<p.length;m++)s.array[d+m]+=u*p[m]}s.needsUpdate=!0}}}async function jd(){let r=new URL("../models/",import.meta.url),e=await K0?.portrait,t=e?.glb||await q0(new URL("operator-street.glb.gz?v=scan-4",r)),i=Wn().setMeshoptDecoder(Bi);e&&i.register(R=>to(R,e));let n=await i.parseAsync(t,r.href),s=n.scene,a=new Ka(s),o=R=>a.clipAction(Ci.findByName(n.animations,R)).play(),l=o("Portrait arrival"),c=o("Portrait listening"),h=ad.map((R,G)=>{let ee=[],he=[],pe=new Re,O=new yi;for(let ne=0;ne<R.length;ne+=3){let me=Math.PI/1800,Te=R.length-3,Ve=at=>(R[(at+Te-3)%Te]+2*R[at]+R[(at+3)%Te])*me*.25;O.set(Ve(ne),Ve(ne+1),Ve(ne+2),"ZYX"),pe.setFromEuler(O),ee.push(ne/36),he.push(pe.x,pe.y,pe.z,pe.w)}return new Qt("mixamorig"+(G?"Head":"Neck")+".quaternion",ee,he)}),u=a.clipAction(new Ci("Listening gaze",-1,h,Ja)).play(),d=a.clipAction(new Ci("Breathing",-1,[["Spine1",-.014],["Spine2",-.009],["Neck",.017]].map(([R,G])=>{let ee=[],he=[];for(let pe=0;pe<=48;pe++){let O=pe*Math.PI/24,ne=G*(.5-.5*Math.cos(O+.22*Math.sin(O)))*.5;ee.push(pe*.1),he.push(Math.sin(ne),0,0,Math.cos(ne))}return new Qt("mixamorig"+R+".quaternion",ee,he)}),Ja)).play(),p=["cinema","edit","model","mocap","live"],m=l,g=!1,f="";l.setEffectiveWeight(0);let x={value:1},v={value:new y},_=[],M=[],E=[],S;s.updateMatrixWorld(!0);let b=R=>s.getObjectByName("mixamorig"+R).matrixWorld.clone(),B={Left:b("LeftFoot"),Right:b("RightFoot")};s.traverse(R=>{if(R.isBone&&M.push({node:R,p:new y,q:new Re,rawPosition:R.position.clone(),rawRotation:R.quaternion.clone()}),!R.isSkinnedMesh)return;let G=R.material.name;if(R.frustumCulled=!1,!R.material.transparent&&G!=="Eyewear | clear coated optical glass"&&(R.boundingSphere=R.geometry.boundingSphere?.clone()||null),G.startsWith("Wardrobe | black cotton tee")&&nd(R),/^(Face|Skin|Neck) \|/.test(G)&&(rd(R.material,x),G==="Skin | frontal detail"&&(S=R)),R.morphTargetInfluences){E.push({node:R,previous:[...R.morphTargetInfluences],raw:[...R.morphTargetInfluences]});let ee=J0(R);ee&&_.push(ee)}if(G.startsWith("Hair |")&&sd(R,v),R.material?.name==="Eyewear | clear coated optical glass"){let ee=R.material;ee.transmission=0,ee.metalness=1,ee.transparent=!0,ee.depthWrite=!1,ee.side=ai,R.renderOrder=2,ee.onBeforeCompile=he=>{he.fragmentShader=he.fragmentShader.replace("#include <opaque_fragment>",`
          float viewCos=clamp(dot(normal,normalize(vViewPosition)),0.0,1.0);
          float fresnel=0.035+0.78*pow(1.0-viewCos,5.0);
          float highlight=smoothstep(1.0,4.0,max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b));
          diffuseColor.a=clamp(fresnel+0.15*highlight,0.0,0.85);
          #include <opaque_fragment>
        `)}}});let L=ld(s,S.skeleton),z=[],Z=new y,U=new y,q=new y,k=new y,le=new y,xe=new y,Q=new y,Y=new y,oe=new y,F=new y,W=new Re,ce=new Re,A=new Re;function w(R,G,ee){R.getWorldPosition(F),G.getWorldPosition(Y).sub(F).normalize(),oe.copy(ee).sub(F).normalize(),W.setFromUnitVectors(Y,oe).multiply(R.getWorldQuaternion(ce)),R.quaternion.copy(R.parent.getWorldQuaternion(A).invert().multiply(W))}function N(R,G,ee,he,pe){R.getWorldPosition(Z),G.getWorldPosition(U),ee.getWorldPosition(q);let O=Z.distanceTo(U),ne=U.distanceTo(q);le.copy(he).sub(Z);let me=Le.clamp(le.length(),Math.abs(O-ne)+1e-6,O+ne-1e-6);le.normalize(),pe?xe.copy(pe):xe.copy(U).sub(Z),xe.addScaledVector(le,-xe.dot(le)).normalize();let Te=(O*O-ne*ne+me*me)/(2*me);Q.copy(Z).addScaledVector(le,Te).addScaledVector(xe,Math.sqrt(Math.max(0,O*O-Te*Te))),w(R,G,Q),w(G,ee,he)}function K(R){for(let{thigh:G,shin:ee,foot:he,anchor:pe,rotation:O}of z){if(s.localToWorld(k.copy(pe)),!R&&he.getWorldPosition(q).distanceToSquared(k)<1e-8)continue;N(G,ee,he,k);let ne=s.getWorldQuaternion(ce).multiply(O);he.quaternion.copy(ee.getWorldQuaternion(A).invert().multiply(ne))}}let P=s.getObjectByName("mixamorigRightForeArm"),j=s.getObjectByName("mixamorigRightHand"),I=s.getObjectByName("mixamorigHead"),D=new y,V=new y,re=s.getObjectByName("Grip_edit"),ae=s.getObjectByName("mixamorigRightHandIndex3"),T=s.getObjectByName("mixamorigRightArm");function X(R){ae.localToWorld(V.set(0,.028,0)),re.worldToLocal(V);let G=R*.003*(1-Le.smoothstep(V.z,.014,.024));G&&(Ae.set(0,0,-G).applyQuaternion(re.getWorldQuaternion(ce)),Ee(T,P,j,Ae))}function H(R){if(R&&f==="edit")return X(R);!R||f!=="live"&&f!=="mocap"||(j.getWorldPosition(D),f==="live"?(I.getWorldPosition(V),D.x+=R*(V.x-D.x)*.65,D.y-=R*.042,D.z+=R*.038):(D.x-=R*.19,D.z+=R*.09),w(P,j,D))}let J=s.getObjectByName("mixamorigLeftArm"),ue=s.getObjectByName("mixamorigLeftForeArm"),$=s.getObjectByName("mixamorigLeftHand"),de=s.getObjectByName("mixamorigLeftHandMiddle1"),ve=["Thumb","Index","Middle","Ring","Pinky"].map(R=>({name:R,bones:[1,2,3].map(G=>s.getObjectByName("mixamorigLeftHand"+R+G))})).filter(R=>R.bones.every(Boolean)),Me=new Re,ge=new y,_e=s.getObjectByName("mixamorigRightHandMiddle1"),ye=s.getObjectByName("mixamorigSpine2"),Ae=new y;function Ee(R,G,ee,he){ee.getWorldPosition(k).add(he),ee.getWorldQuaternion(Me),N(R,G,ee,k),ee.quaternion.copy(G.getWorldQuaternion(A).invert().multiply(Me))}let Be=new y,be=new y,ke=new y,Je=new y;function qe(R,G,ee,he,pe,O,ne){G.getWorldPosition(be),ee.getWorldPosition(D),ke.subVectors(D,be).normalize(),he.getWorldPosition(Je).sub(D).normalize();let me=Le.smoothstep(ke.angleTo(Je),1.02,1.86)*ne;me&&(R.getWorldPosition(Be),ee.getWorldQuaternion(Me),le.subVectors(D,Be).normalize(),be.sub(Be).applyAxisAngle(le,pe*me).add(Be),w(R,G,be),w(G,ee,D),O&&(ke.subVectors(D,be).normalize(),le.crossVectors(Je,ke).normalize(),Me.premultiply(W.setFromAxisAngle(le,O*me))),ee.quaternion.copy(G.getWorldQuaternion(A).invert().multiply(Me)))}let Oe=s.getObjectByName("Grip_cinema"),Ue=[[-.055,.062,.13],[.055,.062,.13],[0,.048,.138],[0,.019,.137]];function Ge(R){let G=-1/0;for(let he of Ue)I.localToWorld(V.fromArray(he)),G=Math.max(G,Oe.worldToLocal(V).x);let ee=Math.max(0,G+.041)*R;ee&&(Ae.set(ee,0,0).applyQuaternion(Oe.getWorldQuaternion(ce)),Ee(T,P,j,Ae))}function te(R){if(R){if(f==="cinema"&&(qe(T,P,j,_e,-.57,.39,R),Ge(R)),f==="live"){let G=Le.smoothstep(j.getWorldPosition(D).y-I.getWorldPosition(V).y,-.32,-.04);Ee(T,P,j,Ae.set(-.028,-.068,-.025).multiplyScalar(G*R)),qe(T,P,j,_e,.63,.45,R)}if(f==="model"){s.worldToLocal(ye.getWorldPosition(V)),s.worldToLocal(j.getWorldPosition(D));let G=Le.clamp(.266+V.z-D.z,.08,.18);Ae.set(0,0,G*R).applyQuaternion(s.getWorldQuaternion(ce)),Ee(T,P,j,Ae),Ee(J,ue,$,Ae)}(f==="model"||f==="edit")&&qe(J,ue,$,de,.82,0,R)}}let We;function pt(R){if(!(!R||f!=="cinema")&&(We??(We=s.getObjectByName("Lens_support")),!!We)){We.getWorldPosition(ge),de.getWorldPosition(Y),$.getWorldPosition(q),k.copy(ge).sub(Y).multiplyScalar(R).add(q),$.getWorldQuaternion(Me),N(J,ue,$,k),$.quaternion.copy(ue.getWorldQuaternion(A).invert().multiply(Me));for(let{name:G,bones:ee}of ve){let he=We.userData.fingerTargets?.[G];if(he)for(let pe=0;pe<2;pe++)We.parent.localToWorld(k.fromArray(he[pe])),ee[pe+1].getWorldPosition(D).lerp(k,R),w(ee[pe],ee[pe+1],D)}}}for(let R of[d,u,c])R.setEffectiveWeight(0);l.setEffectiveWeight(1),a.update(0);for(let R of M)R.restQ=R.node.quaternion.clone(),R.restP=R.node.position.clone(),R.rawRotation.copy(R.restQ),R.rawPosition.copy(R.restP);let He=s.getObjectByName("mixamorigHips"),mt=["LeftEye","RightEye"].map(R=>s.getObjectByName(R)),It=s.getObjectByName("mixamorigNeck"),qt=new y,Dt=new Re,_t=new yi,Pe={story:[1.58,.21,.31,-.07,.08,0,.16],missions:[1.88,.04,.52,-.04,.24,.46,.04],project:[1.32,.15,.32,.06,.15,0,.05],skills:[1.95,-.24,.42,.09,.18,0,.08],contact:[2.48,-.04,-.43,.07,-.15,1,.24],settings:[1.52,.19,.13,.17,.04,0,0],news:[1.68,-.12,.56,-.04,.17,0,.09],previous:[1.12,-.05,-.43,.04,-.1,0,0],next:[1.12,-.05,.5,-.04,.13,0,0],branch:[1.13,.09,-.26,.08,-.05,0,.05],node:[.86,.17,.12,-.04,.04,0,.04],portrait:[1.68,-.07,.13,-.1,.04,0,.23],wide:[1.63,-.18,-.34,.03,-.17,0,.05],lobby:[1.25,.08,.12,.02,.02,0,.06]},Ne=new Float32Array(7),nt=new Float32Array(7),rt,dt,Ot;function kt(R,G,ee){if(ee||g){rt=null,Ot=G,Ne.fill(0);return}if(G!==Ot&&(Ot=G,rt=Pe[G?.split(":")[0]],dt=R,nt.set(Ne)),!rt)return;let he=(R-dt)/rt[0];if(he>=1){rt=null,Ne.fill(0);return}for(let pe=0;pe<6;pe++){let O=pe===4?.06:pe===3?.035:0,ne=Le.smootherstep(he,O,.28+O),me=1-Le.smootherstep(he,.61+O,1);Ne[pe]=Le.lerp(nt[pe],rt[pe+1],ne)*me}Ne[6]=nt[6]*(1-Le.smoothstep(he,0,.24)),rt===Pe.story&&(Ne[0]*=Math.cos((he-.27)*8.3)),rt===Pe.contact&&(Ne[6]+=.22*Math.sin((he-.32)*29)*Le.smoothstep(he,.29,.4)*(1-Le.smoothstep(he,.61,.72)))}function Di(R,G){let ee=G?0:Math.sin(R*1.23),he=G?0:Math.sin(R*.71);for(let{node:ze,restP:Ct,restQ:Nt}of M){let Ke=ze===He?.19:ze===I?.28:ze.name.includes("RightHand")?.06:ze===J?.12:.22;ze.position.lerp(Ct,1-Ke),ze.quaternion.slerp(Nt,1-Ke)}He.position.y+=.013,He.position.x-=.013+.005*he,He.rotateY(.15+.026*he),ye.rotateX(-.11),It.rotateX(-.058),ye.rotateY(.115+.025*ee+Ne[3]),ye.rotateZ(-.067),J.rotateX(.105+.084*ee),J.rotateZ(.011+.026*he),I.getWorldQuaternion(ce),Dt.setFromEuler(_t.set(.149+.022*ee+Ne[0],-.183+.078*he+Ne[1],-.044+.026*ee+Ne[2],"YXZ")),Dt.premultiply(s.getWorldQuaternion(W)).slerp(ce,.24),I.quaternion.copy(I.parent.getWorldQuaternion(A).invert().multiply(Dt));let pe=Ne[4],O=Ne[6],ne=Math.sin(Math.PI*pe);s.localToWorld(D.set(-.255+.008*ee-.127*pe-.045*ne-.09*O,.853+.004*ee+.605*pe,.173+.011*he+.135*pe+.19*ne)),qt.set(-.35-.5*ne,-1.4*pe,-1).applyQuaternion(s.getWorldQuaternion(ce)),N(T,P,j,D,qt);let me=3.09*pe;s.localToWorld(D.set(-.224+.008*ee-.195*pe-.06*ne-.26*O,.853+.605*pe-.12*Math.cos(me),.19+.012*he+.135*pe+.19*ne+.12*Math.sin(me))),w(j,_e,D),pe>.55&&(_e.getWorldPosition(le).sub(j.getWorldPosition(F)).normalize(),W.setFromAxisAngle(le,-1.12*Le.smoothstep(pe,.55,1)).multiply(j.getWorldQuaternion(ce)),j.quaternion.copy(P.getWorldQuaternion(A).invert().multiply(W)));let Te=S.morphTargetInfluences[S.morphTargetDictionary.eyeBlinkLeft],Ve=R%7.6,at=(ze,Ct)=>Le.smoothstep(Ve,ze,ze+.09)-Le.smoothstep(Ve,Ct,Ct+.12),Ye=G?0:.049*at(1.16,1.72)-.064*at(4.14,5.05)+.021*at(5.64,6.81),ot=G?0:.028*at(4.18,5.19)-.013*at(1.2,1.73),De=1-Le.smoothstep(Te,.1,.72);for(let ze of mt)ze.rotation.set((ot-.011)*De,(Ye+.032+.16*Ne[1])*De,0)}let Wt=new Re,wt=new Re,Oi;function C(R,G){let ee=R-Oi;Oi=R,I.getWorldQuaternion(ce),wt.copy(Wt).invert().multiply(ce),Wt.copy(ce);let he=v.value;G||!Number.isFinite(ee)||ee<0||ee>.25?he.set(0,0,0):ee>0&&(he.multiplyScalar(Math.exp(-ee*10)),he.x=Le.clamp(he.x-.028*(wt.y+wt.z),-.004,.004),he.z=Le.clamp(he.z+.025*wt.x,-.003,.003))}function ie(R=!1){m.setEffectiveWeight(0),g=p.includes(R),f=g?R:"";let G=g?"Discipline "+R:R===!0?"Portrait presentation":"Portrait arrival";m=o(G),g||(m.setLoop(Lu,1),m.clampWhenFinished=!0);for(let{node:ee,previous:he}of E)he.splice(0,he.length,...ee.morphTargetInfluences);for(let{node:ee,p:he,q:pe}of M)he.copy(ee.position),pe.copy(ee.quaternion)}function se(R,G,ee,he){kt(R,he,ee);let pe=m.getClip().duration,O=Number.isFinite(G)&&!ee,ne=g?0:O?Le.smoothstep(G,pe-.22,pe):1;m.time=g?O?G%pe:pe*.4:O?Math.min(pe,G):0;let me=O?Math.max(0,G-pe+.22):R;c.time=me%c.getClip().duration,c.setEffectiveWeight(ne),m.setEffectiveWeight(1-ne),u.time=R%u.getClip().duration,u.setEffectiveWeight(ee?0:ne),d.time=R%d.getClip().duration,d.setEffectiveWeight(ee?0:ne);for(let{node:Ye,rawPosition:ot,rawRotation:De}of M)Ye.position.copy(ot),Ye.quaternion.copy(De);for(let{node:Ye,raw:ot}of E)for(let De=0;De<ot.length;De++)Ye.morphTargetInfluences[De]=ot[De];a.update(0);for(let{node:Ye,rawPosition:ot,rawRotation:De}of M)ot.copy(Ye.position),De.copy(Ye.quaternion);for(let{node:Ye,raw:ot}of E)for(let De=0;De<ot.length;De++)ot[De]=Ye.morphTargetInfluences[De];if(g)L(f);else{Di(R,ee);let Ye=ee?.235:.225+.064*Math.sin(R*.66)+Ne[5];for(let{node:ot}of E){let De=ot.morphTargetInfluences,ze=ot.morphTargetDictionary;De[ze.mouthSmileLeft]+=Ye,De[ze.mouthSmileRight]+=Ye*.8,De[ze.cheekSquintLeft]+=Ye*.31,De[ze.cheekSquintRight]+=Ye*.29}}let Te=.4;if(O&&G<Te){let Ye=1-Le.smoothstep(G,0,Te);for(let{node:ot,p:De,q:ze}of M)ot.position.lerp(De,Ye),ot.quaternion.slerp(ze,Ye);for(let ot of E)ot.node.morphTargetInfluences.forEach((De,ze,Ct)=>{Ct[ze]=Le.lerp(De,ot.previous[ze],Ye)})}let Ve=O?Le.smoothstep(G,0,Te):1;H(Ve),te(Ve),pt(Ve);let at=S.morphTargetInfluences[S.morphTargetDictionary.eyeBlinkLeft];x.value=1-Le.smoothstep(at,.1,.62);for(let Ye of _)Ye();C(R,ee),K(O&&G<Te)}se(0,1/0,!0);for(let R of["Left","Right"]){let G=me=>s.getObjectByName("mixamorig"+R+me),ee=G("Foot"),he=R==="Left"?1:-1,pe=B[R],O=s.worldToLocal(ee.getWorldPosition(new y));O.x=he*.13,O.y=pe.elements[13]+.01635;let ne=new Re().setFromRotationMatrix(pe);ne.premultiply(W.setFromAxisAngle(le.set(0,1,0),he*.14)),z.push({thigh:G("UpLeg"),shin:G("Leg"),foot:ee,anchor:O,rotation:ne})}return K(!0),ie(),{root:s,begin:ie,pose:se,parser:n.parser,get duration(){return m.getClip().duration},head:s.getObjectByName("mixamorigHead"),wrist:s.getObjectByName("mixamorigRightHand"),hips:s.getObjectByName("mixamorigHips")}}Ts();lc();var Rc=["cinema","edit","model","mocap","live"];async function qd(r){if(!Rc.includes(r))throw Error("Unknown discipline");let e={cinema:6,edit:4,model:3,mocap:4,live:10}[r],t=new URL("../models/equipment/"+r+".glb.gz?v="+e,import.meta.url),i=await fetch(t);if(!i.ok)throw Error("Equipment download failed ("+i.status+")");let n=await Es(i.body);return(await Wn().setMeshoptDecoder(Bi).parseAsync(n,new URL(".",t).href)).scene}function Bc(r,e){return[...new Set([r,e])].map(t=>[0,1,2].map(()=>{let i=new fn(16777215,0,6,.98,.76,2);return i.visible=!1,t.add(i,i.target),i}))}function Kd(r,e,t,i=r,n=Bc(e,i)){function s(A,w){let N=t.getObjectByName("Grip_"+A),K=t.getObjectByName("Kit_"+A),P=w.getObjectByName("Held_"+A);return P.name=K.name,P.position.copy(K.position),P.quaternion.copy(K.quaternion),A==="model"&&P.position.set(-.006,-.0041,-.006),A==="mocap"&&(P.position.set(-.009,0,-.012),P.children.find(I=>I.material?.name==="Grip elastomer")?.scale.set(8/11,1,8/11)),N.remove(K),N.add(P),P.visible=!1,P}let a={},o={},l={},c={value:1},h=new y,u,d,p,m,g,f,x,v=t.getObjectByName("mixamorigHead"),_={value:!1},M={value:new et},E={value:0},S=new y(.01,-.037,.014),b=new y,B=t.getObjectByName("mixamorigRightHandIndex3"),L=new y,z=[new y(-.75,1.34,-1.68),new y(.86,1.34,-1.35)],Z=new y(0,1,0),U=new y,q=new ht;function k(A){A.updateWorldMatrix(!0,!0);let w=A.matrixWorld.clone().invert(),N=new Ce,K=new St,P=new St;A.traverse(I=>{!I.isMesh||I.userData.groundShadow||!I.geometry.attributes.position||(I.geometry.boundingBox||I.geometry.computeBoundingBox(),N.multiplyMatrices(w,I.matrixWorld),K.union(P.copy(I.geometry.boundingBox).applyMatrix4(N)))});let j=[];if(!K.isEmpty())for(let I of[K.min.x,K.max.x])for(let D of[K.min.y,K.max.y])for(let V of[K.min.z,K.max.z])j.push(new y(I,D,V));return{root:A,points:j}}function le(A,w){let N=w.getObjectByName("Set_"+A),K=s(A,w);if(r.add(N),N.visible=!1,a[A]={set:N,held:K},A==="edit"){let X=new y(.86,0,-1.05);N.rotation.y=-.85,N.position.set(.35,0,-1.12).sub(X.clone().applyQuaternion(N.quaternion))}if(A==="model"){u=s("model_slate",w),d=w.getObjectByName("Impeller"),d.position.set(.82,.652,-1.1),N.add(d);let X=new tt(new Fn(.0046,8e-4,.006,12),new ti({color:16763987,metalness:.55,roughness:.31}));X.name="Stylus_nib",X.position.copy(S),X.position.y+=.003,K.add(X)}let P=k(N),j=k(K);if(o[A]=[P,j],l[A]=[j,P],A==="edit"&&N.traverse(X=>{X.material?.name==="review face"&&(l.edit=[k(X),j])}),A==="model"){let X=N.getObjectByName("LED_cabinet_3");l.model=[X?k(X):P,k(u),k(d)]}let I=A==="live"&&N.getObjectByName("Fader_bank_13_24");if(I&&(l.live[1]=k(I)),A==="live"){let X;N.traverse(J=>{J.material?.name==="LEDs and meters, green"&&(X=J)});let H=X&&k(X);if(H?.points.length){let J=(H.points[0].x+H.points[H.points.length-1].x)/2;for(let ue of H.points)ue.x=J+(ue.x-J)*.34;l.live.push(H)}}let D=new Set;for(let X of[N,K,A==="model"&&u])X&&X.traverse(H=>{H.material&&D.add(H.material)});for(let X of D)X.onBeforeCompile=H=>{H.uniforms.kitPhase=c,H.vertexShader=`varying vec3 kitWorld;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 kitWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),H.fragmentShader=`uniform float kitPhase; varying vec3 kitWorld;
`+H.fragmentShader.replace("#include <opaque_fragment>",`
          if(kitPhase<1.){
            vec3 cell=floor(kitWorld*155.);
            float noise=fract(sin(dot(cell,vec3(17.1,51.7,9.2)))*4375.1);
            float reveal=.70*clamp(kitWorld.y/1.95,0.,1.)+.29*noise;
            if(reveal>=kitPhase)discard;
            outgoingLight+=vec3(.28,.86,.91)*(1.-smoothstep(0.,.085,kitPhase-reveal));
          }
          #include <opaque_fragment>`)};if(A==="cinema"&&(f=[...D].find(X=>X.name==="Warm backlight diffuser")),A==="live"&&(x=[...D].find(X=>X.name==="LEDs and meters, green"),x)){let X=x.onBeforeCompile;x.customProgramCacheKey=()=>"meter-segments",x.onBeforeCompile=H=>{X(H),H.uniforms.cueTime=E,H.vertexShader=`uniform float cueTime; varying float segment;
`+H.vertexShader.replace("#include <begin_vertex>",`
            #include <begin_vertex>
            float channel=floor((position.x+1.024)/.0598);
            float row=floor((position.y-.0215)/.00925);
            float level=5.6+2.4*sin(cueTime*5.3+channel*.84)+1.6*sin(cueTime*11.+channel*2.3);
            segment=row<0.?1.:smoothstep(row-.4,row+.4,level);
          `),H.fragmentShader=`varying float segment;
`+H.fragmentShader.replace("#include <emissivemap_fragment>",`
            #include <emissivemap_fragment>
            diffuseColor.rgb*=mix(.18,1.,segment);
            totalEmissiveRadiance*=segment;
          `)}}let V=[...D].find(X=>["Client reference picture","slate face"].includes(X.name));if(V){let X=V.onBeforeCompile;V.customProgramCacheKey=()=>"touch-screen",V.roughness=.3,V.onBeforeCompile=H=>{X(H),H.uniforms.clientLuminance=_,H.uniforms.contact=M,H.fragmentShader=`uniform bool clientLuminance; uniform vec4 contact;
`+H.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if(clientLuminance) diffuseColor.rgb=vec3(dot(diffuseColor.rgb,vec3(.2126,.7152,.0722)));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(clientLuminance) totalEmissiveRadiance=vec3(dot(totalEmissiveRadiance,vec3(.2126,.7152,.0722)));`).replace("#include <opaque_fragment>",`
            float radius=length(kitWorld-contact.xyz);
            float aa=clamp(fwidth(radius),.00015,.0016);
            float cursor=1.-smoothstep(.00045,.00045+aa,abs(radius-.008));
            outgoingLight*=1.-.42*contact.w*(1.-smoothstep(.003,.020,radius));
            outgoingLight+=vec3(1.2,1.,.32)*cursor*contact.w;
            #include <opaque_fragment>
          `)}}let re=[...D].find(X=>X.name==="Camera_01_lens");if(re){let X=re.onBeforeCompile;re.customProgramCacheKey=()=>"coated-camera-lens",re.onBeforeCompile=H=>{X(H),H.fragmentShader=H.fragmentShader.replace("#include <opaque_fragment>",`
          float angle=1.-abs(dot(normal,normalize(vViewPosition)));
          outgoingLight+=mix(vec3(.006,.025,.032),vec3(.08,.034,.17),smoothstep(.01,.46,angle))*angle;
          #include <opaque_fragment>
        `)}}let ae=[...D].find(X=>X.name==="Retroreflective ceramic");ae&&(ae.metalness=.08,ae.roughness=.39,ae.emissive.setHex(8424591));let T=[...D].find(X=>X.name==="Tracked LED face");if(T){let X=T.onBeforeCompile;T.customProgramCacheKey=()=>"tracked-led-panorama",T.onBeforeCompile=H=>{X(H),H.uniforms.wallViewer={value:h},H.fragmentShader=`uniform vec3 wallViewer;
`+H.fragmentShader.replace("#include <emissivemap_fragment>",`
          vec3 direction=normalize(kitWorld-wallViewer);
          vec2 wallUV=vec2(fract(.60+atan(direction.x,-direction.z)*.15915494),
                           .44-asin(clamp(direction.y,-1.,1.))*.31830989);
          wallUV=clamp((wallUV-vec2(.25))/vec2(.6875,.5),vec2(0.),vec2(1.));
          totalEmissiveRadiance*=texture2D(emissiveMap,wallUV).rgb;
        `)}}if(A==="mocap"&&(p=K.getObjectByName("Tracked_marker"),p)){let X=new ei({color:9566428,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1});m=new wi(new Fn(.005,.005,1,6,1,!0),X,z.length),m.name="Tracking rays",m.frustumCulled=!1,g=new tt(new vs(.019,.024,32),X),g.name="Tracked marker",m.visible=g.visible=!1,N.add(m,g)}}let xe={cinema:[[.91,1.7,-1.12,16768951,22],[-.94,1.29,-1.84,14084607,14]],edit:[[.35,1.09,-1.1,12703466,1.6]],model:[[.96,1.1,-1.93,9230847,6.6],[-.52,1.08,-1.94,16032200,4]],mocap:[[.86,1.34,-1.35,15615285,.18],[-.75,1.34,-1.68,15615285,.18]],live:[[.48,1.09,.9,11263688,.28]]},Q=new y,Y=new y,oe=new y,F="",W=1;function ce(A,w,N,K,P=!1,j){if(a[A]||(A=""),A!==F){a[F]&&(a[F].set.visible=a[F].held.visible=!1),F=A,W=0;for(let T of n)for(let X of T)X.visible=!!A}u&&(u.visible=A==="model");let I=a[A];W=K?1:Math.min(1,W+N*1.8),c.value=W,I&&(I.set.visible=I.held.visible=!0,I.held.scale.setScalar(1),u?.visible&&u.scale.setScalar(1),A==="model"&&(d.rotation.y=w*.25));let D=A==="cinema"&&P,V=D&&j==="off";D&&v&&(v.getWorldPosition(oe),e.worldToLocal(oe),oe.y-=.13);let re=A==="live"&&P&&j!=="go";if(_.value=A==="edit"&&P&&j==="luma",A==="cinema"&&f&&(f.emissiveIntensity=V?0:1,f.color.setScalar(V?.12:1)),A==="live"&&x&&(E.value=w,x.emissiveIntensity=re?0:1),m&&(m.visible=A==="mocap"&&P,m.count=j==="single"?1:z.length,g.visible=m.visible&&m.count===z.length),m?.visible){p.getWorldPosition(L),a.mocap.set.worldToLocal(L);for(let T=0;T<m.count;T++)U.subVectors(L,z[T]),q.scale.y=U.length(),q.position.lerpVectors(z[T],L,.5),q.quaternion.setFromUnitVectors(Z,U.normalize()),q.updateMatrix(),m.setMatrixAt(T,q.matrix);m.instanceMatrix.needsUpdate=!0,g.position.copy(L),g.lookAt(h)}let ae=A==="model"?u:["edit","live"].includes(A)?I.held:null;if(ae){if(A==="model"||A==="edit"&&B){A==="model"?I.held.localToWorld(b.copy(S)):B.localToWorld(b.set(0,.028,0)),ae.worldToLocal(b);let T=1-Le.smoothstep(b.z,.014,.024);ae.localToWorld(b.setZ(.009)),M.value.set(b.x,b.y,b.z,T)}A==="live"?Q.set(.012,.047,-.014):Q.set(.02,.05,.025),Y.copy(Q),Y.z+=A==="live"?-.38:.38,ae.localToWorld(Q),ae.localToWorld(Y),e.worldToLocal(Q),e.worldToLocal(Y)}for(let T of n)T.forEach((X,H)=>{let J=xe[A]?.[H];if(J){X.position.set(J[0],J[1],J[2]),D&&v&&H===0?X.target.position.copy(oe):A==="model"?X.target.position.set(.82,.73,-1.1):A==="live"?X.target.position.set(.51,.85,.43):X.target.position.set(0,A==="cinema"?1.07:1.23,0),X.color.setHex(J[3]);let ue=D?H===0?44:7:J[4];X.intensity=H===0&&(V||re)?0:ue*W}else H===2&&ae?(X.position.copy(Q),X.target.position.copy(Y),X.color.setHex(A==="live"?11067365:13360880),X.intensity=(A==="live"?.015:.14)*W):X.intensity=0})}return{mount:le,show:ce,viewer:h,bounds:o,items:l}}var lo=[[0,1.105,3.28,.06],[12,1.12,3.22,.12],[24,1.19,2.89,.25],[35,1.34,2.14,-.12],[46,1.35,2.1,.04],[55,.97,2.37,-.36],[65,1.09,2.3,-.43],[78,1.34,2.1,-.62],[88,1.34,2.13,-.4],[101,1.19,2.76,.42],[111,1.16,2.91,.31],[120,1.105,3.28,.06]],Jd={lean:[1.25,2.4,-.26],gaze:[1.37,1.97,.21],rear:[1.2,2.85,-1.65]},Ii=[[1.32,1.85,-.14,.025,39],[1.24,2.3,.54,.1,47],[.91,3.35,2.48,Math.PI/4,49],[1.29,2.22,.8,-.09,43],[1.04,3.15,-.68,.25,51],[1.28,2.32,-.32,.04,44]],Yd=12,Zd=Ii.length*Yd;function Pc(r){let e=r/Yd,t=Math.floor(e)%Ii.length,i=Ii[t],n=Ii[(t+1)%Ii.length],s=Ii[(t+Ii.length-1)%Ii.length],a=Ii[(t+2)%Ii.length],o=e%1,l=o-.78*Math.sin(2*Math.PI*o)/(2*Math.PI);return i.map((c,h)=>{let u=n[h],d=(u-s[h])*.5,p=(a[h]-c)*.5;return c+l*(d+l*(3*(u-c)-2*d-p+l*(2*(c-u)+d+p)))})}var Y0={cinema:{work:[.91,4.12,.21],technique:[1.34,2.05,.47],equipment:[.92,4.15,-.47]},edit:{work:[.96,4.06,-.23],technique:[1.13,2.04,-.51],equipment:[1.15,3.82,.46]},model:{work:[.94,4.16,.32],technique:[1.15,2.24,.72],equipment:[.93,3.86,-.63]},mocap:{work:[.9,4.23,-.34],technique:[1.1,2.75,-.68],equipment:[.95,4.35,.24]},live:{work:[.96,4.07,.14],technique:[1.32,2.17,.27],equipment:[1.01,3.71,-.31]}};function Qd(r,e,t,i){let n=Y0[t];if(n&&i){let u=n[i]||n.work;if(i!=="technique")return u;let d=.5-.5*Math.cos(e*Math.PI/7);return[u[0]+.035*d,u[1]-.12*d,u[2]+.13*d]}if(Jd[r])return Jd[r];let s=e%lo.at(-1)[0],a=lo.findIndex(u=>u[0]>s),o=lo[a-1],l=lo[a],c=(s-o[0])/(l[0]-o[0]),h=c*c*(3-2*c);return[1,2,3].map(u=>o[u]+(l[u]-o[u])*h)}var Z0={missions:[1.14,3.45,-.48,.69,46],story:[1.32,2.24,.32,.03,40],contact:[1.18,2.76,-.72,.08,46],archive:[1,3.35,-1.72,.54,48],news:[1.1,3.02,1.05,.19,51],settings:[1.08,2.72,.1,.04,53]};async function $d(r,e,t=!1,i=new bi,n){let s=await jd(),a=new yt;a.position.set(191.72,-.1,-5.5),i.add(a),a.add(s.root);let o=new yt;o.position.copy(a.position),e?.add(o);let l=e?o:a,c=Bc(a,l),h=Kd(a,a,s.root,l,c),u=new Set,d=new Set;s.root.traverse($=>{$.name.startsWith("Kit_")&&($.visible=!1)});function p($){!Rc.includes($)||u.has($)||d.has($)||(d.add($),qd($).then(de=>{h.mount($,de),u.add($),r.dataset.skill===$&&r.dispatchEvent(new Event("posechange"))}).catch(de=>console.warn("Studio equipment unavailable",de)).finally(()=>d.delete($)))}i.add(new Br(12965097,7760499,.95));let m=new Ri(16765613,1.65),g=new Ri(7982079,2.9);m.position.set(-3,3,2),g.position.set(3,2,-3);let f=new Ri(15854591,.72);f.position.set(1,1.7,3),i.add(m,g,f);let x=new tt(new oi(.85,.6),new bt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v; void main(){gl_FragColor=vec4(.003,.004,.006,.48*(1.-smoothstep(.05,1.,dot(v,v))));}"}));x.rotation.x=-Math.PI/2,x.position.y=6e-4,a.add(x);let v=new y,_="",M=!1,E=0,S=-1/0;r.addEventListener("recordchange",()=>{p(r.dataset.skill)});let b="",B=!1,L=0,z=0,Z=0,U=1/0,q=0,k=!1,le=-1;function xe($,de,ve){E=$;let Me=r.dataset.skill||"",ge=r.dataset.open==="discipline",_e=!r.dataset.open;_e&&!k&&(q=E,le=-1);let ye=Math.floor((E-q)/Zd);(_!==Me||ge&&!M||_e&&ye!==le)&&(s.begin(Me||ge),S=E,U=ve?1/0:E+.65,B=!1),_e&&(le=ye),Me&&Me!==_&&p(Me),k=_e,_=Me,M=ge;let Ae=_==="edit"?2.5:0;Ae!==z&&(L=s.root.rotation.y,z=Ae,Z=E),(!ve||!B)&&(ve&&(L=z),s.root.rotation.y=Le.lerp(L,z,Le.smootherstep(E-Z,0,.88)),s.pose(E,E-S,ve,r.dataset.reaction),B=!ve),h.show(_,E,de,ve,M&&r.dataset.inspection==="technique",r.dataset.demo);let Ee=u.has(_)?_:"";return Ee!==b&&(b=Ee,n?.(Ee)),s.hips.getWorldPosition(v),x.position.x=v.x-a.position.x,x.position.z=v.z-a.position.z,E<U?!1:(U=1/0,!0)}let Q=new y,Y=new y,oe=new y,F=new y,W=new y,ce=new y,A=Array.from({length:32},()=>new y),w={cinema:[[-.94,.02,-1.84],[-.94,1.53,-1.84],[.91,.02,-1.12],[.91,1.88,-1.12]],edit:[[.02,.68,-1.12],[.69,1.4,-1.12]],model:[[-1.16,.44,-1.98],[1.86,1.48,-1.98],[.82,.7,-1.1]],mocap:[[-.76,.03,-1.68],[-.76,1.48,-1.68],[.87,.03,-1.34],[.87,1.48,-1.34]],live:[[-.43,.76,.17],[1.39,1.14,1.14]]};function N($,de,ve,Me,ge,_e){let ye=de==="technique",Ae=de==="equipment",Ee=Ae&&$==="live",Be={cinema:ye?-.86:Ae?-.34:.19,edit:ye?-1.15:Ae?-.9:-1.48,model:Ae?-.28:.18,mocap:Ae?.64:ye?.16:.03,live:ye?-1.43:Ae?2.95:2.16}[$],be=ye&&$==="mocap"?.56:ye&&$==="edit"?.54:$==="live"?Ae?.63:ye?.42:.26:$==="edit"?.25:Ae&&$==="mocap"?.34:Ae?.13:ye?.18:.07,ke=ge?50:39,Je=Be+(Ae?.08:0);F.set(Math.sin(Je)*Math.cos(be),Math.sin(be),Math.cos(Je)*Math.cos(be)),Y.set(Math.cos(Je),0,-Math.sin(Je)),oe.crossVectors(F,Y),s.head.getWorldPosition(Q).sub(a.position);let qe=0,Oe=(Pe,Ne,nt)=>A[qe++].set(Pe,Ne,nt),Ue=ye&&$==="edit";if($==="edit"&&h.items.edit){for(let{root:Pe,points:Ne}of h.items.edit){Pe.updateWorldMatrix(!0,!1);for(let nt of Ne)A[qe++].copy(nt).applyMatrix4(Pe.matrixWorld).sub(a.position)}if(Ue&&Oe(Q.x,Q.y+.14,Q.z),!Ue&&!Ae){for(let Pe of[-.27,.27])A[qe++].copy(Q).addScaledVector(Y,Pe).y+=.18,A[qe++].copy(Q).addScaledVector(Y,Pe).y-=.52;Oe(v.x-a.position.x,.86,v.z-a.position.z)}}else if(ye&&$==="cinema"){Oe(.7,1.54,-1.29),Oe(1.11,1.88,-.95);for(let Pe of[-.27,.27])A[qe++].copy(Q).addScaledVector(Y,Pe).y+=.19,A[qe++].copy(Q).addScaledVector(Y,Pe).y-=.49}else if(ye&&$==="live"&&h.items.live){for(let Pe of[-.31,.31])A[qe++].copy(Q).addScaledVector(Y,Pe).y+=.23,A[qe++].copy(Q).addScaledVector(Y,Pe).y-=.56;for(let Pe=0;Pe<2;Pe++){let{root:Ne,points:nt}=h.items.live[Pe];Ne.updateWorldMatrix(!0,!1);let rt=(nt[0].x+nt[nt.length-1].x)/2;for(let dt of nt)ce.copy(dt),Pe===1&&(ce.x=rt+(ce.x-rt)*.42),A[qe++].copy(ce).applyMatrix4(Ne.matrixWorld).sub(a.position)}}else if(Ae&&$!=="model"&&h.bounds[$]){for(let{root:Pe,points:Ne}of h.bounds[$]){Pe.updateWorldMatrix(!0,!1);for(let nt of Ne)A[qe++].copy(nt).applyMatrix4(Pe.matrixWorld).sub(a.position)}Oe(Q.x,Q.y+.12,Q.z)}else if($==="model"&&ge&&!Ae){for(let Pe of[-.31,.31])A[qe++].copy(Q).addScaledVector(Y,Pe).y+=.21,Oe(v.x-a.position.x+Pe,0,v.z-a.position.z);Oe(.68,.69,-1.1),Oe(.97,.9,-1.1)}else if(Ae&&$==="model")s.root.getObjectByName("Grip_model_slate").getWorldPosition(ce).sub(a.position),Oe(ce.x-.13,ce.y-.08,ce.z),Oe(ce.x+.13,ce.y+.1,ce.z),Oe(Q.x,Q.y+.24,Q.z),Oe(.64,.65,-1.1),Oe(1,.88,-1.1);else if(Ee)for(let Pe of ge?[-.15,1.14]:[-.44,1.4])for(let Ne of[.24,1.12])Oe(Pe,.78,Ne),Oe(Pe,1.14,Ne);else{Oe(Q.x-.17,Q.y+.2,Q.z),Oe(Q.x+.17,Q.y+.2,Q.z);let Pe=v.x-a.position.x,Ne=v.z-a.position.z,nt=ye||Ae&&$==="model";if(!nt||$==="cinema"){let dt=Ae||$==="cinema"?0:.26;Oe(Pe-.22,dt,Ne),Oe(Pe+.22,dt,Ne)}let rt=s.root.getObjectByName($==="model"?"Grip_model_slate":"Grip_"+$);if(nt&&rt){rt.getWorldPosition(ce).sub(a.position);let dt=$==="edit"||$==="model"?.17:.1;Oe(ce.x-dt,ce.y-.12,ce.z),Oe(ce.x+dt,ce.y+.16,ce.z)}for(let[dt,Ot,kt]of w[$])nt&&Ot<.5||(Oe(dt-.14,Ot,kt),Oe(dt+.14,Ot,kt))}W.set(0,0,0);let Ge=1/0,te=-1/0,We=1/0,pt=-1/0,He=1/0,mt=-1/0;for(let Pe=0;Pe<qe;Pe++){let Ne=A[Pe],nt=Ne.dot(Y),rt=Ne.dot(oe),dt=Ne.dot(F);Ge=Math.min(Ge,nt),te=Math.max(te,nt),We=Math.min(We,rt),pt=Math.max(pt,rt),He=Math.min(He,dt),mt=Math.max(mt,dt)}W.addScaledVector(Y,(Ge+te)/2).addScaledVector(oe,(We+pt)/2).addScaledVector(F,(He+mt)/2);let It=Math.tan(ke*Math.PI/360),qt=ge?_e:.8,Dt=ye&&$==="cinema"?ge?.74:.4:ge?.86:.48,_t=Ue||Ae&&($==="model"||$==="edit")?.68:Ee?.8:1.45;for(let Pe=0;Pe<qe;Pe++)ce.copy(A[Pe]).sub(W),_t=Math.max(_t,ce.dot(F)+Math.max(Math.abs(ce.dot(Y))/(It*ve/Me*Dt),Math.abs(ce.dot(oe))/(It*qt)));return[W.y,_t+.09,Je,be,ke,W.x,W.z]}function K($,de,ve){let Me=h.items.edit;if(!Me)return;s.head.getWorldPosition(Q).sub(a.position);let ge=Me[1];ge.root.updateWorldMatrix(!0,!1),W.set(0,0,0);for(let ke of ge.points)W.add(ke);W.multiplyScalar(1/ge.points.length).applyMatrix4(ge.root.matrixWorld).sub(a.position),ce.subVectors(W,Q).setY(0).normalize(),Q.addScaledVector(ce,.16),Q.y+=.12;let _e=0;F.set(0,0,0);for(let{root:ke,points:Je}of Me){ke.updateWorldMatrix(!0,!1);for(let qe of Je){let Oe=A[_e++].copy(qe).applyMatrix4(ke.matrixWorld).sub(a.position).sub(Q);F.sub(ce.copy(Oe).normalize())}}if(!_e)return;F.normalize();let ye=Math.atan2(F.x,F.z),Ae=Math.asin(F.y);Y.set(Math.cos(ye),0,-Math.sin(ye)),oe.crossVectors(F,Y);let Ee=de>$,Be=$/de,be=.3;for(let ke=0;ke<_e;ke++){let Je=A[ke],qe=-Je.dot(F);if(qe<=.08)return;be=Math.max(be,Math.abs(Je.dot(Y))/(qe*Be*(Ee?.86:.46)),Math.abs(Je.dot(oe))/(qe*(Ee?ve:.74)))}return W.copy(Q).addScaledVector(F,-.55),[W.y,.55,ye,Ae,Math.atan(be)*360/Math.PI,W.x,W.z]}function P($,de,ve,Me){let ge=h.items[$]?.[de];if(!ge?.points.length)return;ge.root.updateWorldMatrix(!0,!1),W.set(0,0,0);for(let[He,mt]of ge.points.entries())A[He].copy(mt).applyMatrix4(ge.root.matrixWorld).sub(a.position),W.add(A[He]);W.multiplyScalar(1/ge.points.length);let _e=Me>ve,ye=$==="edit"&&de===1||$==="model"&&de===1,Ae={cinema:de?-.34:-.4,edit:de?-.65:-.9,model:de===0?1.02:.25,mocap:de?.45:.18,live:de?3.02:.04}[$],Ee=$==="live"&&de===1;_e&&Ee&&(Ae=2.6,W.z+=.045);let be=$==="live"&&de===2?.65:$==="live"&&de===1?.88:$==="model"&&de===2?.35:.14,ke=1/0;$==="live"&&de===0?(F.set(-.18,.08,-1).transformDirection(ge.root.matrixWorld),Ae=Math.atan2(F.x,F.z),be=Math.asin(Le.clamp(F.y,-1,1))):ye?(s.head.getWorldPosition(Q).sub(a.position),F.subVectors(Q,W),ke=Math.max(.16,F.length()*.78),F.normalize(),$==="model"&&F.set(-.52,.24,1).transformDirection(ge.root.matrixWorld),Ae=Math.atan2(F.x,F.z),be=Math.asin(Le.clamp(F.y,-1,1))):F.set(Math.sin(Ae)*Math.cos(be),Math.sin(be),Math.cos(Ae)*Math.cos(be)),Y.set(Math.cos(Ae),0,-Math.sin(Ae)),oe.crossVectors(F,Y);let Je=_e?54:43,qe=ve/Me,Oe=_e?.84:.46,Ue=_e?.56:.73,Ge=Math.tan(Je*Math.PI/360),te=ge.points.length;if($==="mocap"&&de===0&&!_e){s.head.getWorldPosition(Q).sub(a.position),Q.y+=.08,W.lerp(Q,.5);for(let He of[-.13,.13])for(let mt of[-.14,.18])A[te++].copy(Q).addScaledVector(Y,He).addScaledVector(oe,mt)}let We=.21,pt=0;for(let He=0;He<te;He++){ce.copy(A[He]).sub(W),Ee&&(ce.x*=_e?1/3:.58);let mt=ce.dot(F),It=Math.max(Math.abs(ce.dot(Y))/(qe*Oe),Math.abs(ce.dot(oe))/Ue);We=Math.max(We,mt+It/Ge),ye&&(pt=Math.max(pt,It/Math.max(.08,ke-mt)))}return ye&&We>ke&&(We=ke,Je=Math.max(Je,Math.min(84,Math.atan(pt)*360/Math.PI))),[W.y,We+.015,Ae,be,Je,W.x,W.z]}let j,I,D,V,re,ae,T,X,H=1.45,J=($,de,ve)=>ve===2?Math.atan2(Math.sin($-de),Math.cos($-de)):$-de;function ue($,de,ve,Me,ge=!1){let _e=ge?null:r.dataset.open,ye=r.dataset.inspection||"work",Ae=ve>de,Ee=Ae&&_e==="discipline"&&(ye==="technique"&&["cinema","edit","model","live"].includes(_)||ye==="work"&&(_==="model"||_==="edit")),Be=Number(r.dataset.shotTop),be=Number(r.dataset.shotBottom),ke=Ee&&be>Be&&be<=ve,Je=ke?Math.min(.72,Math.max(.2,(be-Be-40)/ve)):.59,Oe=Ae?_e?.5:.535:M?_==="model"&&ye==="equipment"?.48:_==="cinema"&&ye==="technique"?.4:.44:r.hasAttribute("data-tree")?.33:_e?.37:.46,Ue=r.dataset.camera||"auto",Ge,te=0,We=0;if(_e)if(_e==="skills")Ge=[1.05,2.84,-.42,.16,54];else if(Ae&&_e==="missions")Ge=[1.19,2.58,-.22,.05,49];else if(M&&w[_]){let[se,R,G]=Qd("turn",Me?0:E,_,ye),ee=ye==="equipment",he=ye==="technique";if(ee||!he||["edit","mocap","cinema"].includes(_)||_==="live"&&(Ae||r.dataset.demo==="go")){let O=_==="live"&&he&&r.dataset.demo==="go"?2:ee?Number(r.dataset.equipmentItem):NaN,me=Number.isFinite(O)&&P(_,O,de,ve)||_==="edit"&&he&&K(de,ve,ke?Je:.55)||N(_,ye,de,ve,Ae,Je);Ge=me.slice(0,5),te=me[5],We=me[6]}else if(he&&_==="model"){te=.82,We=-1.22;let pe=r.dataset.demo==="right"?.66:-.13;Ge=[.86,Ae?2.16:1.92,pe,.14,42]}else he&&_==="live"?Ge=[1.3,Ae?2.82:2.28,-.92,.33,35]:Ge=[se,R+(Ae?_==="cinema"?.9:.5:0),G,he?.06:.25,32]}else Ge=Z0[_e]||Pc(0);else{let se=Me&&!B?0:E-q,R=ge&&se>2.75?2.75+2.75*Math.sin((se-2.75)/2.75):se;if(ge||Ue==="auto"?Ge=Pc(R):Ue==="wide"?Ge=[1.01,2.68,-.06,.015,55]:Ge=[1.47,1.52,.26,.04,34],Ae){let[G,ee,he,pe,O]=Ge;Ge=[G,Math.max(ee,(Ue==="portrait"?.22:.33)/(de/ve*Math.tan(O*Math.PI/360))),he,pe,O]}}if(_e&&!Me){let se=E*.19;Ge=[...Ge];let G=_==="edit"&&ye==="technique"?.12:ye==="equipment"?Math.min(1,Ge[1]*.4):1;Ge[0]+=.035*G*Math.sin(se),Ge[1]+=.096*G*Math.cos(se),Ge[2]+=.073*G*Math.sin(se*.81)}let He=ke?.5-(Be+be)/(2*ve):M&&ye==="technique"&&(_==="cinema"||_==="mocap")||M&&_==="model"&&ye==="technique"?.15:M?.085:_e?.15:.035,mt=!_e&&!ge&&r.dataset.orbit!==void 0;mt?(X??(X=(j||Ge).slice(0,5)),Ge=X.slice(),Ge[2]+=Number(r.dataset.orbit)):X=void 0;let It=Ae&&!_e?Ue==="wide"?.08:.045:He,qt=[...Ge,te,Oe,Ae?It:0,We],Dt=[ge,_e,Ue,mt,_,b,ye,r.dataset.equipmentItem,r.dataset.demo==="go"||r.dataset.demo==="right",Ae,r.hasAttribute("data-tree")].join("/");if(Me&&B&&re===E&&Dt===D&&!mt&&$.view?.fullWidth===de&&$.view.fullHeight===ve)return!1;Dt!==D&&(I=j||qt,T=ae,V=j?E:E-H,D=Dt);let _t=Le.clamp((E-V)/H,0,1),Pe=Me||mt?1:Le.smootherstep(_t,0,1),Ne=Pe===1?qt:qt.map((se,R)=>{let G=(T?.[R]||0)*H*_t*(1-_t)**3;return I[R]+G+Pe*J(se,I[R],R)});if(Me||mt?ae=void 0:j&&E>re&&(ae=Ne.map((se,R)=>J(se,j[R],R)/(E-re))),re=E,!(!j||Ne.some((se,R)=>Math.abs(se-j[R])>1e-7))&&$.view?.fullWidth===de&&$.view.fullHeight===ve)return!1;j=Ne;let[rt,dt,Ot,kt,Di,Wt,wt,Oi,C]=Ne,ie=dt*Math.cos(kt);return $.position.set(a.position.x+Wt+ie*Math.sin(Ot),a.position.y+rt+dt*Math.sin(kt),a.position.z+C+ie*Math.cos(Ot)),h.viewer.copy($.position),$.lookAt(a.position.x+Wt,a.position.y+rt,a.position.z+C),$.fov=Di,$.focus=dt,$.setViewOffset(de,ve,(.5-wt)*de,Oi*ve,de,ve),$.updateMatrixWorld(),!0}return{scene:i,rigs:c,pose:xe,framing:ue,portraitParser:s.parser}}import{packedGeometry as Q0,sceneBuffer as ep,streetBoot as Is,streetResponse as ip}from"./street-boot.js?v=roof-2";Ts();var Ls=class r extends tt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new At;let i=this,n=t.color!==void 0?new we(t.color):new we(8355711),s=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||r.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new _i,u=new y,d=new y,p=new y,m=new Ce,g=new y(0,0,-1),f=new et,x=new y,v=new y,_=new et,M=new Ce,E=this.camera,S=new Vt(s,a,{samples:c,type:Zt}),b=new bt({name:l.name!==void 0?l.name:"unspecified",uniforms:Ss.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});b.uniforms.tDiffuse.value=S.texture,b.uniforms.color.value=n,b.uniforms.textureMatrix.value=M,this.material=b,this.onBeforeRender=function(B,L,z){if(d.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(z.matrixWorld),m.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),x.subVectors(d,p),x.dot(u)>0)return;x.reflect(u).negate(),x.add(d),m.extractRotation(z.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(p),v.subVectors(d,g),v.reflect(u).negate(),v.add(d),E.position.copy(x),E.up.set(0,1,0),E.up.applyMatrix4(m),E.up.reflect(u),E.lookAt(v),E.far=z.far,E.updateMatrixWorld(),E.projectionMatrix.copy(z.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(E.projectionMatrix),M.multiply(E.matrixWorldInverse),M.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(E.matrixWorldInverse),f.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let Z=E.projectionMatrix;_.x=(Math.sign(f.x)+Z.elements[8])/Z.elements[0],_.y=(Math.sign(f.y)+Z.elements[9])/Z.elements[5],_.z=-1,_.w=(1+Z.elements[10])/Z.elements[14],f.multiplyScalar(2/f.dot(_)),Z.elements[2]=f.x,Z.elements[6]=f.y,Z.elements[10]=f.z+1-o,Z.elements[14]=f.w,i.visible=!1;let U=B.getRenderTarget(),q=B.xr.enabled,k=B.shadowMap.autoUpdate;B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(S),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(L,E),B.xr.enabled=q,B.shadowMap.autoUpdate=k,B.setRenderTarget(U);let le=z.viewport;le!==void 0&&B.state.viewport(le),i.visible=!0},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),i.material.dispose()}}};Ls.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var $0=[[[191.6,1.72,-3],[193.3,4.2,-39],60],[[189.2,1.7,-22.9],[184.2,1.9,-31],62],[[193.2,1.65,-41.3],[201,1.95,-35.6],57],[[201,25,-42],[181,15,-15],58]];async function np(r){if(Is?.images&&/(?:opening|billboard-[^/]+)\.webp$/.test(r.pathname)&&typeof createImageBitmap=="function"){let n=new vt(await Is.images.decode(r,!0));return n.needsUpdate=!0,n}if(typeof document<"u")return new Cr().loadAsync(r.href);let e=await ip(r);if(!e.ok)throw Error("Unable to load "+r.pathname);let t=await createImageBitmap(await e.blob(),{imageOrientation:"flipY",colorSpaceConversion:"none",premultiplyAlpha:"none"}),i=new vt(t);return i.needsUpdate=!0,i}async function rp(r){let e=await np(new URL("../models/hong-kong-street/"+r,import.meta.url));return e.wrapS=Xi,e}async function ev(r,e){let i=await rp(r?"shanghai-bund-night-compact.webp":e?"shanghai-opening.webp":"shanghai-bund-night.webp"),n=new tt(new _s(300,40,24),new bt({side:Lt,depthWrite:!1,uniforms:{panorama:{value:i}},vertexShader:`varying vec3 ray;
      void main() {
        ray = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.);
        gl_Position.z = gl_Position.w;
      }`,fragmentShader:`varying vec3 ray;
      uniform sampler2D panorama;
      void main() {
        vec3 d = normalize(ray);
        vec2 uv = vec2(atan(d.z, d.x) * .15915494 + .13, asin(d.y) * .40 + .544);
        vec3 radiance = (exp2(texture2D(panorama, uv).rgb * 18.) - 1.) / 512.;
        float luminance = dot(radiance, vec3(.2126, .7152, .0722));
        radiance /= 1. + .48 * luminance;
        // Fade the photographed promenade below the silhouette of the modelled block.
        vec3 sky = mix(vec3(.012, .018, .028), radiance * vec3(.33, .44, .64) + vec3(.002, .004, .011),
                       smoothstep(-.075, .015, d.y));
        gl_FragColor = vec4(sky, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));return n.renderOrder=-1,n}function tv(r){for(let[e,t,i,n,s,a]of[[186.2,2.65,-29.2,16770248,39,9],[186.4,2.9,-32,16759431,19,8],[199.1,3.1,-36,16762007,60,12],[200,3.6,-33,16740452,19,8],[187.5,4.1,-21.8,16738395,58,12],[199.4,3.4,-23,6743039,79,11],[187.3,3.7,4.7,16748872,69,11],[199.7,3.1,-1.8,6737663,98,12]]){let o=new Pr(n,s,a);o.position.set(e,t,i),r.add(o)}}var sp=`
  float surfaceHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float surfaceNoise(vec2 p) {
    vec2 i = floor(p), t = fract(p);
    t = t*t*(3.-2.*t);
    return mix(mix(surfaceHash(i), surfaceHash(i+vec2(1,0)), t.x),
               mix(surfaceHash(i+vec2(0,1)), surfaceHash(i+vec2(1)), t.x), t.y);
  }
`;function iv(r,e,t,i){t&&(r.envMapIntensity=1.45);let n=!!r.normalMap;if(e){n||(r.normalMap=e),r.side===Vn&&r.alphaTest===0&&(r.alphaTest=Number.MIN_VALUE);for(let s of["map","aoMap","metalnessMap","roughnessMap","emissiveMap"])r[s]||(r[s]=e)}r.onBeforeCompile=s=>{s.uniforms.sampleNormal={value:n},s.uniforms.weatheredWall={value:t},s.uniforms.litWindows={value:i},s.uniforms.glazedTile={value:r.name.includes("_Tiles_")?1:0},s.vertexShader=`varying vec3 streetWorld;
`+s.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      streetWorld = (modelMatrix *
        #ifdef USE_INSTANCING
          instanceMatrix *
        #endif
        vec4(transformed, 1.)).xyz;`),s.fragmentShader=`varying vec3 streetWorld;
      uniform bool weatheredWall, litWindows, sampleNormal;
      uniform float glazedTile;
      ${sp}
    `+s.fragmentShader.replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      if (weatheredWall) {
          vec2 p = vec2(dot(streetWorld.xz - vec2(193., -30.), vec2(.98, 1.07)), streetWorld.y);
          float dampness = surfaceNoise(p * vec2(.84, .61));
          float run = surfaceNoise(vec2(p.x * 7. + dampness * .9, p.y * .48));
          float pixelSize = max(fwidth(p.x), fwidth(p.y));
          float chips = mix(surfaceNoise(p * 24.), .5, smoothstep(.018, .055, pixelSize));
          float splash = 1. - smoothstep(.09, .88 + .35*dampness, p.y);
          float wet = smoothstep(.30, .76, .48*dampness + .52*run + .18*splash);
          wet *= 1. - .48*smoothstep(.69, .89, chips);
          // The rougher grout keeps a broader highlight than the glazed tile faces.
          float glaze = glazedTile * (1. - smoothstep(.81, .98, roughnessFactor));
          vec3 face = normalize(cross(dFdx(streetWorld), dFdy(streetWorld)));
          float exposedWall = 1. - smoothstep(.35, .8, abs(face.y));
          wet *= exposedWall;
          float gloss = max(wet, exposedWall * .48*glaze);
          diffuseColor.rgb *= mix(vec3(1.), vec3(.57, .55, .52), wet);
          roughnessFactor = mix(roughnessFactor, mix(.23, .105, glaze) + .075*chips, gloss);
      }
    `).replace("#include <normal_fragment_maps>",`
      if (sampleNormal) {
        #include <normal_fragment_maps>
      }`).replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      if (litWindows) {
          float pane = 1. - smoothstep(.41, .69, roughnessFactor);
          float occupancy = .5 + .25*sin(dot(streetWorld.xz, vec2(.67,.31)) + streetWorld.y*1.15)
          + .25*sin(dot(streetWorld.xz, vec2(.44,-.76)) - streetWorld.y*.53);
          float lit = smoothstep(.46, .72, occupancy);
          vec3 lamp = mix(vec3(1., .56, .24), vec3(.57, .83, 1.), smoothstep(.78, .91, occupancy));
          totalEmissiveRadiance += lamp * diffuseColor.rgb * (4.5 * pane * lit);
      }
    `).replace("#include <opaque_fragment>",`
      if (weatheredWall && !all(lessThanEqual(abs(outgoingLight), vec3(65504.)))) {
        outgoingLight = diffuseColor.rgb * .08;
      }
      #include <opaque_fragment>`)}}function nv(r,e){r.onBeforeCompile=t=>{Object.assign(t.uniforms,e),t.vertexShader=`varying vec3 roadWorld;
`+t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
roadWorld = (modelMatrix *
#ifdef USE_INSTANCING
instanceMatrix *
#endif
vec4(transformed, 1.)).xyz;`),t.fragmentShader=`varying vec3 roadWorld;
      uniform sampler2D roadMirror;
      uniform mat4 roadProjection;
      uniform float roadWet;
      ${sp}
      `+t.fragmentShader.replace("#include <opaque_fragment>",`
        if (roadWet > .5) {
          vec2 p = roadWorld.xz;
          float moisture = .68*surfaceNoise(p*.68) + .32*surfaceNoise(p*2.3);
          float pool = smoothstep(.30, .65, moisture);
          vec4 q = roadProjection * vec4(roadWorld, 1.);
          vec2 uv = q.xy / q.w;
          vec2 ripple = vec2(surfaceNoise(p*vec2(7.,13.)), surfaceNoise(p*vec2(13.,6.))) - .5;
          uv += ripple * mix(.009, .002, pool);
          vec2 blur = vec2(.001, .0025) * (1.4 - pool);
          vec3 reflected = .4*texture2D(roadMirror, uv).rgb
                         + .2*texture2D(roadMirror, uv+blur).rgb
                         + .2*texture2D(roadMirror, uv-blur).rgb
                         + .2*texture2D(roadMirror, uv+vec2(blur.x,-blur.y)).rgb;
          float nDotV = clamp(normalize(cameraPosition - roadWorld).y, 0., 1.);
          float fresnel = .0204 + .9796 * pow(1.-nDotV, 5.);
          outgoingLight = mix(outgoingLight * mix(.86, .56, pool), reflected, fresnel * pool);
        }
        #include <opaque_fragment>`)}}function rv(r,e,t,i,n,s,a,o,l){let c=r.getObjectByName(e);if(!c)return;t.colorSpace=ct;let h=new ti({map:t,emissive:16774376,emissiveMap:t,emissiveIntensity:1.05,roughness:.58}),u=new oi(i,n);for(let[d,p]of[[o,-1],[l,1]]){let m=new tt(u,h);m.position.set(d+p*.004,s,a),m.rotation.y=p*Math.PI/2,c.add(m)}}function sv(r){let e=r[0].geometry,t=r.reduce((u,d)=>u+d.geometry.attributes.position.count,0),i=r.reduce((u,d)=>u+d.geometry.index.count,0),n=new Ze;for(let[u,d]of Object.entries(e.attributes))n.setAttribute(u,new je(new Float32Array(t*d.itemSize),d.itemSize));let s=t>65535?new Uint32Array(i):new Uint16Array(i),a=new y,o=new Ie,l=n.attributes,c=0,h=0;for(let u of r){let{attributes:d,index:p}=u.geometry,m=u.matrixWorld,g=m.determinant()<0;o.getNormalMatrix(m);for(let x=0;x<d.position.count;x++,c++)a.fromBufferAttribute(d.position,x).applyMatrix4(m),l.position.setXYZ(c,a.x,a.y,a.z),a.fromBufferAttribute(d.normal,x).applyNormalMatrix(o),l.normal.setXYZ(c,a.x,a.y,a.z),l.uv.setXY(c,d.uv.getX(x),d.uv.getY(x)),d.tangent&&(a.fromBufferAttribute(d.tangent,x).transformDirection(m),l.tangent.setXYZW(c,a.x,a.y,a.z,d.tangent.getW(x)*(g?-1:1)));let f=c-d.position.count;for(let x=0;x<p.count;x+=3)s[h++]=f+p.getX(x),s[h++]=f+p.getX(x+(g?2:1)),s[h++]=f+p.getX(x+(g?1:2))}return n.setIndex(new je(s,1)),n.computeBoundingSphere(),new tt(n,r[0].material)}function av(r){let e=new Map,t=new y;r.updateMatrixWorld(!0),r.traverse(i=>{if(!i.isMesh||i.children.length||i.material.transparent||i.renderOrder)return;let{attributes:n,index:s}=i.geometry,a=s&&n.position.count<=512&&n.normal&&n.uv&&Object.keys(n).every(c=>["position","normal","tangent","uv"].includes(c));if(!a&&i.matrixWorld.determinant()<=0)return;t.setFromMatrixPosition(i.matrixWorld);let l=[a?"static-"+!!n.tangent:i.geometry.id,i.material.id,Math.floor(t.x/28),Math.floor(t.z/28)].join("/");e.has(l)||e.set(l,{join:a,parts:[]}),e.get(l).parts.push(i)});for(let{join:i,parts:n}of e.values()){if(n.length<2)continue;let s=n[0],a=i?sv(n):new wi(s.geometry,s.material,n.length);i||(n.forEach((o,l)=>a.setMatrixAt(l,o.matrixWorld)),a.computeBoundingSphere()),a.castShadow=s.castShadow,a.receiveShadow=s.receiveShadow,r.add(a);for(let o of n)o.removeFromParent()}r.updateMatrixWorld(!0),r.traverse(i=>{i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1})}async function tp(r,e,t,i=r.json.extras.surfacePacks){let n=[...i],s=new Set,a=n.values(),o=!0;async function l(){for(let c of a)try{let h=await fetch(new URL(c.uri,e),{priority:"low"});if(!h.ok)throw new Error("HTTP "+h.status);let u=await h.blob();for(let[d,p,m]of c.textures){let g=await r.getDependency("texture",d),f=m===void 0?u:u.slice(p,p+m,"image/webp"),x;if(typeof createImageBitmap=="function")x=await createImageBitmap(f,{imageOrientation:g.flipY?"flipY":"none",colorSpaceConversion:"none",premultiplyAlpha:"none"});else{let v=URL.createObjectURL(f);try{x=new Image,x.src=v,await x.decode()}finally{URL.revokeObjectURL(v)}}await new Promise(requestAnimationFrame),g.dispose(),g.image=x,g.needsUpdate=!0,t.initTexture(g)}}catch(h){if(!s.has(c)){s.add(c),n.push(c);continue}o=!1,console.warn("Street surface detail unavailable",c.uri,h)}}return await Promise.all([l(),l()]),o}async function ov(r){let e=new URL("crossing-light-opening.webp",r),t=Is?.images?await Is.images.decode(e):await createImageBitmap(await(await ip(e)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),i=typeof OffscreenCanvas=="function"?new OffscreenCanvas(t.width,t.height):document.createElement("canvas");i.width=t.width,i.height=t.height;let n=i.getContext("2d",{willReadFrequently:!0});n.drawImage(t,0,0),t.close();let s=n.getImageData(0,0,i.width,i.height).data,a=Uint16Array.from({length:256},(l,c)=>rc.toHalfFloat((2**(c*18/255)-1)/512)),o=new Uint16Array(s.length);for(let l=0;l<o.length;l+=4)o[l]=a[s[l]],o[l+1]=a[s[l+1]],o[l+2]=a[s[l+2]],o[l+3]=15360;return o}function lv(r){let t=new Uint8Array(r);if(t.length!==196608*4)return null;for(let n=0;n<t.length;n+=384)for(let s=n+1;s<n+384;s++)t[s]+=t[s-1];let i=new Uint16Array(196608*4);for(let n=0;n<196608;n++){let s=2**(t[589824+n]-72);for(let a=0;a<3;a++)i[4*n+a]=rc.toHalfFloat(t[a*196608+n]*s);i[4*n+3]=15360}return i}function co(r,e,t){let i=new Set,n=new yt;return e.traverseVisible(s=>{if(!s.isMesh)return;let a=s.geometry,o=[s.material.id,!!s.isInstancedMesh,!!s.isSkinnedMesh,!!a.attributes.tangent,!!a.attributes.color,Object.keys(a.morphAttributes).join(",")].join("/");i.has(o)||(i.add(o),n.children.push(s))}),r.compileAsync(n,t,e)}async function vy(r,e,t=!1,i=!1,n=null){let s=e&&!t&&Is;if(s&&r!==s.canvas){for(let O of r.attributes)s.canvas.setAttribute(O.name,O.value);r.replaceWith(s.canvas),r=s.canvas}let a=globalThis.document,o=()=>n?n.width:r.clientWidth,l=()=>n?n.height:r.clientHeight,c=()=>n?n.density:devicePixelRatio,h=()=>n?n.hidden:a.hidden,u=!t&&(n?.balanced??globalThis.streetBalanced),d=t?32e4:u?54e4:145e4,p=t?1:u?1.3:1.5,m=(O,ne)=>Math.min(c(),p,Math.sqrt(d/(O*ne)));function g(O){n?n.send("visible",O):e?.classList.toggle("scene-ready",O)}let f=s?.gl||r.getContext("webgl2",{alpha:!0,depth:!0,stencil:!0,antialias:!1});if(!f)throw new Error("WebGL 2 unavailable");let x=new cs({canvas:r,context:f,antialias:!1});s&&(x.capabilities.getMaxAnisotropy=()=>s.maxAnisotropy),x.debug.checkShaderErrors=!1,x.toneMapping=ec,x.outputColorSpace=ct,x.shadowMap.enabled=!t,x.shadowMap.type=Ql,x.shadowMap.autoUpdate=!1;let v=new bi,_=new At(60,1,.08,550),M=Wn().setMeshoptDecoder(Bi).register(Q0),E=t?"crossing-compact.glb":"crossing.gltf",S=new URL("../models/hong-kong-street/Maps/"+E,import.meta.url),b=x.capabilities.isWebGL2&&x.extensions.has("EXT_color_buffer_float"),B=!t&&"DecompressionStream"in globalThis,L=()=>M.loadAsync(S.href),z=Promise.allSettled(["parallel-phantasia","angela-pang-growth"].map(O=>{let ne=new URL(`../models/hong-kong-street/textures/billboard-${O}.webp`,import.meta.url);return np(ne)})),Z=e?new bi:null,U=b?hn:Zt,q=t?null:ed(x,v,_,U,Z),k=s?.programs?.then(O=>{if(!O||!q)return;x.takeLinkedProgram=O.take;let ne=o(),me=l();!ne||!me||(x.setDrawingBufferSize(ne,me,m(ne,me)),q.capture(!1),q.draw(0,!1),x.getContext().flush())});function le(O){let ne=new vt(O);return ne.flipY=!1,ne.generateMipmaps=!1,ne.magFilter=ne.minFilter=xt,ne.needsUpdate=!0,x.initTexture(ne),ne}let xe=s?.images?.roofDepth?.then(O=>O&&le(O)),Q=s?.images?.streetShadows?.then(O=>O?.map(le)),Y=e?$d(e,v,t,Z,O=>{n?n.send("equipment",O):e.dataset.equipmentReady=O}):Promise.resolve(null);s&&Y.then(O=>{let ne=new Set;O.scene.traverseVisible(me=>{if(me.isMesh)for(let Te of Object.values(me.material))Te?.isTexture&&ne.add(Te)});for(let me of ne)x.initTexture(me)}).catch(()=>{}),Y.catch(()=>{});let oe=new ti({name:"Street lamp lens",color:16773084,emissive:16765344,emissiveIntensity:7,roughness:.28}),F=()=>B?ep(new URL("street-v8-start.glb.gz",S)).then(O=>M.parseAsync(O,new URL(".",S).href)).catch(L):L(),W=s?.surfaces?.then(async O=>{if(!O)throw Error("Street surface preparation failed");let me=await Wn().register(Te=>to(Te,O)).parseAsync(O.glb,new URL(".",S).href);await me.parser.getDependencies("material");for(let Te of await me.parser.getDependencies("texture"))Te&&x.initTexture(Te);return me}),ce=W?Promise.all([s.layout,W,z]).then(([O,ne,me])=>O?Qu(O,ne,me,oe):F()).catch(O=>(console.warn("Using original street geometry",O),F())):F(),[A,w,N,K,P]=await Promise.all([ev(t,e),ce,B&&e&&b?ov(S).catch(()=>null):null,xe,Q]),j=!!w.continuation,{scene:I,parser:D}=w;A.position.set(193,0,-30),v.add(A),v.fog=new Ra(2568261,.006);let V=new Ri(12177663,.19);V.target.position.copy(A.position),V.position.copy(A.position).add(new y(-38,61,-29)),V.castShadow=!0,Object.assign(V.shadow.camera,{left:-56,right:56,top:57,bottom:-57,near:1,far:167}),V.shadow.camera.updateProjectionMatrix(),V.shadow.mapSize.setScalar(Math.min(2048,x.capabilities.maxTextureSize)),V.shadow.normalBias=.025,V.shadow.bias=-13e-5,v.add(V,V.target,new Br(11257075,9922130,.16)),tv(v);let re=new Ls(new oi(1,1),{multisample:0,clipBias:2e-4});re.position.set(193,-.099,-30),re.rotation.x=-Math.PI/2,re.updateMatrixWorld();let ae=re.matrixWorld.clone().invert(),T=re.getRenderTarget();T.texture.type=U;let X={roadWet:{value:0},roadMirror:{value:null},roadProjection:{value:new Ce}},H=new Set;I.updateMatrixWorld(!0);function J(O){let ne=new fn(16764051,235,24,1.15,.8);ne.position.copy(O),ne.target.position.copy(O),ne.target.position.y-=6,ne.castShadow=O.distanceToSquared(new y(195,5.8,-12))<9,ne.shadow.bias=-6e-4,v.add(ne,ne.target)}for(let O of w.lights||[])J(new y(...O));I.traverse(O=>{if(O.isMesh){if(O.castShadow=!O.material.transparent,O.receiveShadow=!0,O.parent.name.startsWith("SM_Lamppost")&&O.material.name==="M_Glass_Fade"){O.material=oe;let ne=new St().setFromObject(O).getCenter(new y);ne.y-=.1,J(ne)}H.add(O.material)}});let ue=new wr(new Uint8Array([255,255,255,255]),1,1);ue.needsUpdate=!0;for(let O of H){let ne=!t&&(O.name==="MI_Road_Track"||O.name==="MI_Road_Angle"),me=!t&&/^MI_Wall_(?:Tiles_)?\d+$/.test(O.name),Te=O.name==="MI_Windows_01"||O.name==="MI_Windows_02",Ve=!t&&!ne;ne&&nv(O,X),(O.name==="MI_Advertising_Signboard"||O.name==="MI_Sign_Facade")&&(O.emissiveMap=O.map,O.emissive.set(16771285),O.emissiveIntensity=1.7),(Ve||me||Te)&&iv(O,Ve?ue:null,me,Te),O.map&&(O.map.anisotropy=Math.min(t||u?2:8,x.capabilities.getMaxAnisotropy()))}let $=[["SM_Advertising_Signboard_06",2.23,1.36,.685,1.839,-.105,.092],["SM_Advertising_Signboard_01",2.54,.684,.517,1.95,-.155,.042]];w.lights||(await z).forEach((O,ne)=>{if(O.status==="rejected")return console.warn("Street billboard unavailable",O.reason);let[me,...Te]=$[ne];rv(I,me,O.value,...Te)});let de,ve,Me,ge,_e=384,ye=512,Ae=N?.byteLength===_e*ye*4*Uint16Array.BYTES_PER_ELEMENT?new wr(N,_e,ye,Yt,hn):null;Ae?(Ae.mapping=Lr,Ae.colorSpace=Mt,Ae.minFilter=Ae.magFilter=Gt,Ae.needsUpdate=!0,v.environment=Z.environment=Ae):(de=new Er(x),ve=new os(t?64:128,{type:U}),Me=new as(.18,550,ve),Me.position.copy(A.position),Me.update(x,v),ge=de.fromCubemap(ve.texture)),v.add(I),x.shadowMap.needsUpdate=!0;let Ee=a?.querySelector("#view"),Be=a?.querySelector("#wet"),be=a?.querySelector("#motion"),ke=e?.querySelector?.("[data-pause]"),Je=v.children.filter(O=>O.isSpotLight||O.isPointLight),qe=[V,...Je.filter(O=>O.castShadow)],Oe=P&&qe.length===P.length&&x.capabilities.maxTextureSize>=2048;Oe&&(qe.forEach((O,ne)=>{O.updateWorldMatrix(!0,!1),O.target.updateWorldMatrix(!0,!1),O.shadow.updateMatrices(O);let me=P[ne];O.shadow.map=new Vt(me.image.width,me.image.height),O.shadow.map.texture=me}),x.shadowMap.needsUpdate=!1),q?.configure(A,Je,w.flares,K),w.lights?I.traverse(O=>{O.matrixWorldAutoUpdate=!1}):av(I),q?.restore();let[Ue,Ge]=await Promise.all([Y,s?.programs,k]);if(Ge&&(x.takeLinkedProgram=Ge.take),Ae&&!Ge&&x.extensions.has("KHR_parallel_shader_compile")){x.setRenderTarget(T);try{await Promise.all([co(x,v,_),co(x,Ue.scene,_)]);for(let O of x.info.programs)O.getUniforms(),O.getAttributes()}finally{x.setRenderTarget(null)}}let te=n?.reduced||matchMedia("(prefers-reduced-motion: reduce)"),We=!te.matches&&!i,pt=!1,He=1.7,mt=0,It=0,qt=!1,Dt=!1,_t,Pe=0,Ne=1,nt=0,rt=0;Ue&&(v.onAfterRender=(O,ne,me)=>{me===re.camera&&(O.autoClear=!1,O.render(Ue.scene,me),O.autoClear=!0)});function dt(O=!0){t||(X.roadWet.value=0,X.roadMirror.value=null,(!Be||Be.checked)&&(O&&re.onBeforeRender(x,v,_),X.roadProjection.value.multiplyMatrices(re.material.uniforms.textureMatrix.value,ae),X.roadMirror.value=T.texture,X.roadWet.value=1),q.capture())}function Ot(){if(q)return q.draw(He);x.render(v,_),x.autoClear=!1,Ue&&x.render(Ue.scene,_),x.autoClear=!0}let kt=He;function Di(){if(Ue){let Te=e.dataset.open==="discipline"?.046:.006;return v.fog.density=We?Le.damp(v.fog.density,Te,6,Math.max(0,He-kt)):Te,kt=He,Ue.framing(_,o(),l(),!We,j)}let[O,ne,me]=$0[Ee.selectedIndex];return _.position.set(...O),_.lookAt(...ne),_.fov=me,_.updateProjectionMatrix(),_.updateMatrixWorld(),!1}function Wt(){Pe=0,Dt=!1;let O=o(),ne=l();if(pt||!O||!ne)return;let me=Ne*m(O,ne);(x.getPixelRatio()!==me||r.width!==Math.floor(O*me)||r.height!==Math.floor(ne*me))&&x.setDrawingBufferSize(O,ne,me),_.aspect=O/ne;let Te=u?Math.min(.36,380/Math.max(O,ne))*Ne:Math.min(.5,720/Math.max(O,ne));t||T.setSize(Math.max(1,Math.round(O*Te)),Math.max(1,Math.round(ne*Te))),Ue?.pose(He,0,!We),Di(),X.roadWet.value=0,X.roadMirror.value=null,t?(v.environment=ge.texture,Ue&&(Ue.scene.environment=ge.texture)):!Ae&&(!e||!_t)&&(v.environment=ge.texture,e?Me.position.set(191.6,1.02,-3):Me.position.copy(_.position),Me.update(x,v),_t=de.fromCubemap(ve.texture,_t),v.environment=_t.texture,Ue&&(Ue.scene.environment=_t.texture)),dt(),Ot(),e&&qt&&(n?n.materialsReady():e.dataset.materialsReady="")}function wt(){Dt=!0,!We&&!Pe&&!pt&&!h()&&(Pe=requestAnimationFrame(Wt))}let Oi=n?n.touch:matchMedia("(pointer: coarse), (max-width: 760px)").matches,C=1e3/(t||u||Oi?30:60),ie=0,se=!0;function R(O){if(O+.5<ie){It=requestAnimationFrame(R);return}ie+=Math.max(1,Math.floor((O+.5-ie)/C)+1)*C;let ne=Math.max(0,(O-mt)/1e3);mt=O;let me=Math.min(ne,.065);if(He+=me,Dt)Wt();else{let Ve=Ue?.pose(He,me,!1);if(Ue&&Di()||Ve){let Ye=Ve||O-rt>=95;dt(Ye),Ye&&(rt=O)}Ot()}nt=ne>.046?nt+1:Math.max(0,nt-1);let Te=t?.55:.7;(t||u)&&nt>=20&&Ne>Te&&(Ne=Math.max(Te,Ne-.15),nt=0,wt()),It=requestAnimationFrame(R)}function G(){if(cancelAnimationFrame(It),cancelAnimationFrame(Pe),Pe=0,n&&n.playback(We,pt),be&&(be.checked=We),ke){e.toggleAttribute("data-motion-paused",!We);let O=document.documentElement.lang.startsWith("zh");ke.disabled=pt,ke.setAttribute("aria-pressed",String(!We)),ke.textContent=We?O?"\u66AB\u505C\u52D5\u614B":"Pause motion":O?"\u64AD\u653E\u52D5\u614B":"Resume motion"}se||(!pt&&We&&!h()?(ie=mt=performance.now(),It=requestAnimationFrame(R)):Dt&&wt())}function ee(O){We=O,G(),wt()}be?.addEventListener("change",()=>ee(be.checked)),ke?.addEventListener("click",()=>ee(!We)),te.addEventListener("change",()=>ee(!te.matches&&!i)),(n||a).addEventListener("visibilitychange",G),n?.addEventListener("pause",()=>ee(!We));for(let O of["recordchange","posechange","skilllevelup"])e?.addEventListener(O,wt);Ee?.addEventListener("change",wt),Be?.addEventListener("change",wt),(n||window).addEventListener("resize",wt),r.addEventListener("webglcontextlost",O=>{O.preventDefault(),pt=!0,g(!1),G()}),r.addEventListener("webglcontextrestored",()=>{pt=!1,Ae?Ae.needsUpdate=!0:(v.remove(I),Me.position.copy(A.position),Me.update(x,v),de.fromCubemap(ve.texture,ge),v.add(I)),_t?.dispose(),_t=null,q?.restore(),x.shadowMap.needsUpdate=!Oe,Wt(),g(!0),G()}),Wt(),x.debug.checkShaderErrors=!0,delete x.takeLinkedProgram,Ge?.dispose(),G(),n||g(!0);let he=x.getContext();if(n){let O=new Uint8Array(4);he.readPixels(he.drawingBufferWidth>>1,he.drawingBufferHeight>>1,1,1,he.RGBA,he.UNSIGNED_BYTE,O),n.send("firstFrame",Array.from(O))}let pe=he.fenceSync?.(he.SYNC_GPU_COMMANDS_COMPLETE,0);if(pe&&(he.flush(),await new Promise(O=>{function ne(){he.isContextLost()||he.clientWaitSync(pe,0,0)!==he.TIMEOUT_EXPIRED?O():setTimeout(ne,6)}ne()}),he.deleteSync(pe)),se=!1,G(),Ue&&!t&&x.extensions.has("KHR_parallel_shader_compile")){let O=()=>{if(pt||e.dataset.skill||h())return;let ne=Ue.rigs.flat(),me=x.getRenderTarget();for(let Te of ne)Te.visible=!0;try{x.setRenderTarget(T),Promise.all([co(x,v,_),co(x,Ue.scene,_)]).catch(Te=>console.warn("Equipment lighting warmup unavailable",Te))}finally{x.setRenderTarget(me);for(let Te of ne)Te.visible=!1}};requestAnimationFrame(()=>requestAnimationFrame(()=>{typeof requestIdleCallback=="function"?requestIdleCallback(O,{timeout:1200}):setTimeout(O,80)}))}t||requestAnimationFrame(()=>requestAnimationFrame(async()=>{let O=[];if(j){async function ne(me){return await w.installGeometry(me,We&&!h()),w.entryPacket=null,j=!1,We||wt(),!0}try{let me=new URL(w.continuation,S);await ne(await cc(w.entryPacket,me))}catch(me){console.warn("Street continuation unavailable",me);let Te=new URL("street-layout-v1.bin.gz",S);async function Ve(){let at=1e3;for(;;)try{return await ne(await cc(null,Te))}catch{await new Promise(Ye=>setTimeout(Ye,at)),at=Math.min(3e4,at*2)}}O.push(Ve())}}u||O.push(tp(D,S,x)),Ae&&!i&&O.push(ep(new URL("crossing-radiance.gz",S)).then(ne=>{let me=lv(ne);if(!me)throw new Error("Invalid crossing probe dimensions");return Ae.image.data=me,Ae.needsUpdate=!0,!0}).catch(ne=>(console.warn("Full-detail lighting unavailable",ne),!1))),e&&!u&&O.push(rp("shanghai-bund-night.webp").then(ne=>{let me=A.material.uniforms.panorama;return me.value.dispose(),me.value=ne,!0}).catch(ne=>(console.warn("Full-resolution sky unavailable",ne),!1))),Ue&&!u&&!i&&O.push(tp(Ue.portraitParser,new URL("../models/",import.meta.url),x)),qt=(await Promise.all(O)).every(Boolean),_t?.dispose(),_t=null,wt()})),e||(document.querySelector("fieldset").disabled=!1,document.querySelector("#status").hidden=!0)}export{vy as mountStreet};
