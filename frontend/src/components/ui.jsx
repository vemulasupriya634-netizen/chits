import {LoaderCircle,Search,ChevronDown,ArrowUpRight,IndianRupee,CheckCircle2,Clock3,AlertCircle,Download,CalendarDays,UsersRound,Wallet,TrendingUp,HandCoins,ChartNoAxesCombined} from 'lucide-react';
export const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n)||0);
export function Loading(){return <div className="loading"><LoaderCircle className="spin" size={22}/> Loading your records…</div>}
export function ErrorBox({message}){return message?<div className="errorbox"><AlertCircle size={18}/>{message}</div>:null}
export function Button({children,variant='primary',...props}){return <button className={`button ${variant}`} {...props}>{children}</button>}
export function PageTitle({eyebrow,title,description,action}){return <div className="page-title"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description&&<p>{description}</p>}</div>{action}</div>}
export function Badge({children,tone='green'}){return <span className={`badge ${tone}`}>{children}</span>}
export function StatCard({label,value,sub,icon:Icon,tone='blue'}){return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19}/></div><div><div className="stat-label">{label}</div><div className="stat-value">{value}</div>{sub&&<div className="stat-sub">{sub}</div>}</div><ArrowUpRight className="stat-arrow" size={17}/></article>}
export const icons={IndianRupee,UsersRound,Wallet,TrendingUp,HandCoins,ChartNoAxesCombined,Search,ChevronDown,CheckCircle2,Clock3,Download,CalendarDays};
