import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  User, 
  Download, 
  Copy, 
  RefreshCw, 
  Globe, 
  CheckCircle,
  FileSpreadsheet,
  Settings
} from 'lucide-react';

// --- DATA SOURCE (模拟数据) ---

const US_TAX_FREE_STATES = [
  { code: 'DE', name: 'Delaware', zipPrefix: ['197', '198', '199'] },
  { code: 'OR', name: 'Oregon', zipPrefix: ['970', '971', '972', '973', '974'] },
  { code: 'NH', name: 'New Hampshire', zipPrefix: ['030', '031', '032', '033'] },
  { code: 'MT', name: 'Montana', zipPrefix: ['590', '591', '592'] },
  { code: 'AK', name: 'Alaska', zipPrefix: ['995', '996', '997'] }
];

const US_NORMAL_STATES = [
  { code: 'CA', name: 'California', zipPrefix: ['900', '902', '941'] },
  { code: 'NY', name: 'New York', zipPrefix: ['100', '112', '103'] },
  { code: 'TX', name: 'Texas', zipPrefix: ['750', '770', '733'] },
  { code: 'FL', name: 'Florida', zipPrefix: ['331', '320', '328'] },
  { code: 'WA', name: 'Washington', zipPrefix: ['980', '981', '990'] }
];

const DATA_SETS = {
  US: {
    lastNames: ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'],
    maleNames: ['James', 'Robert', 'John', 'Michael', 'David', 'William', 'Richard', 'Joseph', 'Thomas', 'Charles'],
    femaleNames: ['Mary', 'Patricia', 'Jennifer', 'Linda', 'Elizabeth', 'Barbara', 'Susan', 'Jessica', 'Sarah', 'Karen'],
    streets: ['Main St', 'High St', 'Broadway', 'Park Ave', 'Oak St', 'Pine St', 'Maple Ave', 'Cedar Ln', 'Elm St', 'Washington Blvd'],
    cities: {
      DE: ['Wilmington', 'Dover', 'Newark'],
      OR: ['Portland', 'Salem', 'Eugene'],
      NH: ['Manchester', 'Nashua', 'Concord'],
      MT: ['Billings', 'Missoula', 'Great Falls'],
      AK: ['Anchorage', 'Fairbanks', 'Juneau'],
      CA: ['Los Angeles', 'San Francisco', 'San Diego'],
      NY: ['New York', 'Brooklyn', 'Buffalo'],
      TX: ['Houston', 'Austin', 'Dallas'],
      FL: ['Miami', 'Orlando', 'Tampa'],
      WA: ['Seattle', 'Tacoma', 'Spokane']
    }
  },
  JP: {
    lastNames: ['佐藤 (Sato)', '鈴木 (Suzuki)', '高橋 (Takahashi)', '田中 (Tanaka)', '伊藤 (Ito)', '渡辺 (Watanabe)', '山本 (Yamamoto)'],
    maleNames: ['翔太 (Shota)', '拓哉 (Takuya)', '健太 (Kenta)', '大輔 (Daisuke)', '直樹 (Naoki)', '蓮 (Ren)', '浩 (Hiroshi)'],
    femaleNames: ['陽菜 (Hina)', '美咲 (Misaki)', 'さくら (Sakura)', '結衣 (Yui)', '愛 (Ai)', '葵 (Aoi)', '美月 (Mizuki)'],
    prefectures: [
      { name: '東京都 (Tokyo)', cities: ['Shinjuku-ku', 'Shibuya-ku', 'Minato-ku', 'Chiyoda-ku'], zipBase: '100' },
      { name: '大阪府 (Osaka)', cities: ['Osaka-shi', 'Sakai-shi', 'Toyonaka-shi'], zipBase: '530' },
      { name: '北海道 (Hokkaido)', cities: ['Sapporo-shi', 'Asahikawa-shi', 'Hakodate-shi'], zipBase: '060' },
      { name: '京都府 (Kyoto)', cities: ['Kyoto-shi', 'Uji-shi', 'Kameoka-shi'], zipBase: '600' }
    ],
    streets: ['1-chōme', '2-chōme', '3-chōme', 'Sakura-dori', 'Heiwa-dori']
  },
  KR: {
    lastNames: ['김 (Kim)', '이 (Lee)', '박 (Park)', '최 (Choi)', '정 (Jung)', '강 (Kang)', '조 (Cho)'],
    maleNames: ['민준 (Min-jun)', '서준 (Seo-jun)', '도현 (Do-hyun)', '예준 (Ye-jun)', '지훈 (Ji-hoon)', '준서 (Jun-seo)'],
    femaleNames: ['서연 (Seo-yeon)', '지우 (Ji-woo)', '서현 (Seo-hyun)', '민서 (Min-seo)', '하은 (Ha-eun)', '윤서 (Yun-seo)'],
    provinces: [
      { name: 'Seoul', cities: ['Gangnam-gu', 'Mapo-gu', 'Songpa-gu', 'Yongsan-gu'], zipBase: '04' },
      { name: 'Busan', cities: ['Haeundae-gu', 'Busanjin-gu', 'Dongnae-gu'], zipBase: '48' },
      { name: 'Incheon', cities: ['Yeonsu-gu', 'Bupyeong-gu'], zipBase: '21' },
      { name: 'Gyeonggi-do', cities: ['Suwon-si', 'Seongnam-si', 'Yongin-si'], zipBase: '16' }
    ],
    streets: ['Gangnam-daero', 'Teheran-ro', 'Sejong-daero', 'Hakdong-ro', 'Olympic-ro']
  },
  TW: {
    lastNames: ['陳 (Chen)', '林 (Lin)', '黃 (Huang)', '張 (Zhang)', '李 (Li)', '王 (Wang)', '吳 (Wu)', '劉 (Liu)'],
    maleNames: ['家豪 (Chia-hao)', '志明 (Chih-ming)', '俊傑 (Chun-chieh)', '承恩 (Cheng-en)', '冠宇 (Kuan-yu)'],
    femaleNames: ['雅婷 (Ya-ting)', '怡君 (Yi-chun)', '淑芬 (Shu-fen)', '詩涵 (Shih-han)', '宜靜 (Yi-ching)'],
    regions: [
      { name: 'Taipei City', districts: ['Xinyi Dist', 'Da’an Dist', 'Zhongshan Dist'], zipBase: '110' },
      { name: 'New Taipei City', districts: ['Banqiao Dist', 'Xinzhuang Dist', 'Sanchong Dist'], zipBase: '220' },
      { name: 'Taichung City', districts: ['Xitun Dist', 'Beitun Dist'], zipBase: '407' },
      { name: 'Kaohsiung City', districts: ['Zuoying Dist', 'Sanmin Dist'], zipBase: '813' }
    ],
    streets: ['Zhongzheng Rd', 'Xinyi Rd', 'Ren\'ai Rd', 'Heping E Rd', 'Nanjing W Rd']
  },
  HK: {
    lastNames: ['Chan', 'Wong', 'Lee', 'Cheung', 'Lau', 'Lam', 'Ip', 'Kwok'],
    maleNames: ['Wai-lam', 'Ka-ho', 'Chi-wai', 'Ho-yin', 'Chun-kit', 'Man-lok'],
    femaleNames: ['Hiu-tung', 'Ka-yee', 'Tsz-ching', 'Wing-sum', 'Pui-shan', 'Yan-ting'],
    regions: [
      { name: 'Hong Kong Island', districts: ['Central', 'Wan Chai', 'Causeway Bay', 'North Point'] },
      { name: 'Kowloon', districts: ['Tsim Sha Tsui', 'Mong Kok', 'Kwun Tong', 'Yau Ma Tei'] },
      { name: 'New Territories', districts: ['Sha Tin', 'Tuen Mun', 'Tsuen Wan', 'Yuen Long'] }
    ],
    streets: ['Queen\'s Road', 'Hennessy Road', 'Nathan Road', 'Des Voeux Road', 'King\'s Road']
  },
  SG: {
    lastNames: ['Tan', 'Lim', 'Lee', 'Ng', 'Ong', 'Wong', 'Goh', 'Chua'],
    maleNames: ['Wei Ming', 'Jun Hao', 'Zhi Wei', 'Jian Hong', 'Yi Xuan'],
    femaleNames: ['Hui Xin', 'Jia Yi', 'Xin Yi', 'Wan Ting', 'Si Hui'],
    regions: [
      { name: 'Central', districts: ['Orchard', 'Marina Bay', 'Tanjong Pagar', 'Bugis'] },
      { name: 'East', districts: ['Tampines', 'Bedok', 'Pasir Ris', 'Changi'] },
      { name: 'West', districts: ['Jurong East', 'Clementi', 'Bukit Batok'] },
      { name: 'North', districts: ['Woodlands', 'Yishun', 'Sembawang'] }
    ],
    streets: ['Orchard Road', 'Beach Road', 'North Bridge Road', 'Robinson Road', 'Serangoon Road']
  }
};

// --- HELPER FUNCTIONS ---

const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const generatePhoneNumber = (country) => {
  const formats = {
    US: `+1 (${getRandomInt(200, 999)}) ${getRandomInt(200, 999)}-${getRandomInt(1000, 9999)}`,
    JP: `+81 ${getRandomInt(70, 90)}-${getRandomInt(1000, 9999)}-${getRandomInt(1000, 9999)}`,
    KR: `+82 10-${getRandomInt(2000, 9999)}-${getRandomInt(2000, 9999)}`,
    TW: `+886 9${getRandomInt(10, 99)}-${getRandomInt(100, 999)}-${getRandomInt(100, 999)}`,
    HK: `+852 ${getRandomInt(5, 9)}${getRandomInt(1000000, 9999999)}`,
    SG: `+65 ${getRandomInt(8, 9)}${getRandomInt(1000000, 9999999)}`
  };
  return formats[country] || 'N/A';
};

const generateAddress = (country, usTaxFree) => {
  const data = DATA_SETS[country];
  let state = '', city = '', street = '', zip = '', detail = '';

  if (country === 'US') {
    const statePool = usTaxFree ? US_TAX_FREE_STATES : [...US_TAX_FREE_STATES, ...US_NORMAL_STATES];
    const selectedState = getRandomItem(statePool);
    state = `${selectedState.name} (${selectedState.code})`;
    const stateCities = data.cities[selectedState.code] || ['Springfield', 'Franklin', 'Clinton'];
    city = getRandomItem(stateCities);
    street = `${getRandomInt(1, 9999)} ${getRandomItem(data.streets)}`;
    zip = `${getRandomItem(selectedState.zipPrefix)}${getRandomInt(10, 99)}`;
    detail = `Apt ${getRandomInt(1, 200)}`;
  } else if (country === 'JP') {
    const pref = getRandomItem(data.prefectures);
    state = pref.name;
    city = getRandomItem(pref.cities);
    const chome = getRandomInt(1, 6);
    const block = getRandomInt(1, 30);
    const bldg = getRandomInt(1, 20);
    street = `${getRandomItem(data.streets)}`;
    detail = `${chome}-${block}-${bldg}`;
    zip = `〒${pref.zipBase}-${getRandomInt(1000, 9999)}`;
  } else if (country === 'KR') {
    const prov = getRandomItem(data.provinces);
    state = prov.name;
    city = getRandomItem(prov.cities);
    street = `${getRandomItem(data.streets)} ${getRandomInt(1, 200)}gil`;
    detail = `Bldg ${getRandomInt(100, 200)}, Rm ${getRandomInt(101, 1500)}`;
    zip = `${prov.zipBase}${getRandomInt(100, 999)}`;
  } else if (country === 'TW') {
    const reg = getRandomItem(data.regions);
    state = reg.name;
    city = getRandomItem(reg.districts);
    const sec = getRandomInt(1, 5);
    street = `${getRandomItem(data.streets)} Sec. ${sec}`;
    detail = `No. ${getRandomInt(1, 500)}, Floor ${getRandomInt(2, 20)}`;
    zip = `${reg.zipBase}`;
  } else if (country === 'HK') {
    const reg = getRandomItem(data.regions);
    state = reg.name; 
    city = getRandomItem(reg.districts);
    street = getRandomItem(data.streets);
    detail = `Block ${String.fromCharCode(65 + getRandomInt(0, 5))}, Floor ${getRandomInt(1, 40)}, Flat ${getRandomInt(1, 8)}`;
    zip = '999077'; 
  } else if (country === 'SG') {
    state = 'Singapore';
    const reg = getRandomItem(data.regions);
    city = getRandomItem(reg.districts);
    street = getRandomItem(data.streets);
    detail = `Blk ${getRandomInt(100, 900)}, #${getRandomInt(2, 30)}-${getRandomInt(100, 999)}`;
    zip = `${getRandomInt(10, 80)}${getRandomInt(1000, 9999)}`;
  }

  return { state, city, street, detail, zip };
};

export default function App() {
  const [config, setConfig] = useState({
    country: 'US',
    gender: 'random', 
    count: 1,
    usTaxFree: false
  });
  
  const [results, setResults] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newResults = [];
      const { country, gender, count, usTaxFree } = config;
      const data = DATA_SETS[country];

      for (let i = 0; i < count; i++) {
        let selectedGender = gender;
        if (gender === 'random') {
          selectedGender = Math.random() > 0.5 ? 'male' : 'female';
        }
        
        const firstName = getRandomItem(selectedGender === 'male' ? data.maleNames : data.femaleNames);
        const lastName = getRandomItem(data.lastNames);
        const fullName = country === 'US' || country === 'SG' 
          ? `${firstName} ${lastName}` 
          : `${lastName}${firstName}`;

        const address = generateAddress(country, usTaxFree);

        newResults.push({
          id: i + 1,
          gender: selectedGender,
          name: fullName,
          phone: generatePhoneNumber(country),
          country: country,
          ...address
        });
      }
      setResults(newResults);
      setIsGenerating(false);
    }, 400);
  };

  useEffect(() => {
    handleGenerate();
  }, []); 

  const downloadCSV = () => {
    if (results.length === 0) return;
    const headers = ['编号(ID)', '姓名(Name)', '性别(Gender)', '国家(Country)', '省/州(State)', '城市(City)', '街道(Street)', '门牌/详细(Detail)', '邮编(Zip)', '电话(Phone)'];
    
    const csvRows = [
      headers.join(','),
      ...results.map(row => {
        return [
          row.id,
          `"${row.name}"`,
          row.gender,
          row.country,
          `"${row.state}"`,
          `"${row.city}"`,
          `"${row.street}"`,
          `"${row.detail}"`,
          `"\t${row.zip}"`, 
          `"\t${row.phone}"`
        ].join(',');
      })
    ];

    const csvContent = '\uFEFF' + csvRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `virtual_identities_${config.country}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Globe className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-900">虚拟身份生成器</h1>
          </div>
          <p className="text-slate-500">美国免税州 / 港台日韩 / 真实格式地址</p>
        </header>

        {/* Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Region Select */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <MapPin className="w-4 h-4" /> 选择地区
              </label>
              <select 
                value={config.country} 
                onChange={(e) => setConfig({...config, country: e.target.value})}
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-slate-50"
              >
                <option value="US">🇺🇸 美国 (USA)</option>
                <option value="JP">🇯🇵 日本 (Japan)</option>
                <option value="KR">🇰🇷 韩国 (South Korea)</option>
                <option value="TW">🇹🇼 台湾 (Taiwan)</option>
                <option value="HK">🇭🇰 香港 (Hong Kong)</option>
                <option value="SG">🇸🇬 新加坡 (Singapore)</option>
              </select>
            </div>

            {/* Gender Select */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <User className="w-4 h-4" /> 性别
              </label>
              <div className="flex gap-2">
                {['random', 'male', 'female'].map(g => (
                  <button
                    key={g}
                    onClick={() => setConfig({...config, gender: g})}
                    className={`flex-1 py-2.5 px-3 rounded-lg text-sm font-medium transition-colors
                      ${config.gender === g 
                        ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                        : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'}`}
                  >
                    {g === 'random' ? '随机' : g === 'male' ? '男' : '女'}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4" /> 生成数量
              </label>
              <input 
                type="number" 
                min="1" 
                max="1000"
                value={config.count}
                onChange={(e) => setConfig({...config, count: parseInt(e.target.value) || 1})}
                className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-slate-50"
              />
            </div>

            {/* Special Options */}
            <div className="space-y-2 flex flex-col justify-end">
              {config.country === 'US' && (
                <label className="flex items-center gap-2 cursor-pointer p-2.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100">
                  <input 
                    type="checkbox" 
                    checked={config.usTaxFree}
                    onChange={(e) => setConfig({...config, usTaxFree: e.target.checked})}
                    className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-slate-700">仅生成免税州</span>
                </label>
              )}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 flex justify-end gap-3">
             <button 
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-md active:transform active:scale-95"
            >
              {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
              生成数据 (Generate)
            </button>
          </div>
        </div>

        {/* Results Area */}
        {results.length > 0 && (
          <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                生成结果 ({results.length})
              </h2>
              {results.length > 1 && (
                <button 
                  onClick={downloadCSV}
                  className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm"
                >
                  <Download className="w-4 h-4" /> 导出 Excel (CSV)
                </button>
              )}
            </div>

            {/* Single Result View (Card) */}
            {results.length === 1 ? (
              <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden max-w-2xl mx-auto">
                <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
                  <span className="font-mono text-xs text-slate-500">ID: {results[0].id}</span>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-bold">{results[0].country}</span>
                    {config.usTaxFree && results[0].country === 'US' && (
                      <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-bold">Tax-Free</span>
                    )}
                  </div>
                </div>
                <div className="p-6 grid gap-6">
                  {/* Name Section */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-blue-50 rounded-full text-blue-600">
                      <User className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-slate-500 font-medium">姓名 (Name)</p>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-lg font-bold text-slate-800">{results[0].name}</p>
                        <button onClick={() => copyToClipboard(results[0].name)} className="text-slate-400 hover:text-blue-600">
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-400 mt-1 capitalize">{results[0].gender}</p>
                    </div>
                  </div>

                  <hr className="border-slate-100" />

                  {/* Address Section */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-indigo-50 rounded-full text-indigo-600">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-slate-500 font-medium mb-3">地址详情 (Address Details)</p>
                      <div className="space-y-3 bg-slate-50 rounded-lg p-3 border border-slate-100">
                        
                        {/* Country */}
                        <div className="flex flex-col border-b border-slate-200 pb-2">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Country (国家)</span>
                          <div className="flex justify-between items-center group">
                            <span className="text-sm font-bold text-slate-800">{results[0].country}</span>
                            <button onClick={() => copyToClipboard(results[0].country)} className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-blue-600 transition-opacity p-1"><Copy className="w-3 h-3" /></button>
                          </div>
                        </div>

                        {/* State */}
                        <div className="flex flex-col border-b border-slate-200 pb-2">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">State/Province (省/州)</span>
                          <div className="flex justify-between items-center group">
                            <span className="text-sm font-medium text-slate-800">{results[0].state}</span>
                            <button onClick={() => copyToClipboard(results[0].state)} className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-blue-600 transition-opacity p-1"><Copy className="w-3 h-3" /></button>
                          </div>
                        </div>

                        {/* City */}
                        <div className="flex flex-col border-b border-slate-200 pb-2">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">City (城市)</span>
                          <div className="flex justify-between items-center group">
                            <span className="text-sm font-medium text-slate-800">{results[0].city}</span>
                            <button onClick={() => copyToClipboard(results[0].city)} className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-blue-600 transition-opacity p-1"><Copy className="w-3 h-3" /></button>
                          </div>
                        </div>

                        {/* Street */}
                        <div className="flex flex-col border-b border-slate-200 pb-2">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Street (街道)</span>
                          <div className="flex justify-between items-center group">
                            <span className="text-sm font-medium text-slate-800">{results[0].street}</span>
                            <button onClick={() => copyToClipboard(results[0].street)} className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-blue-600 transition-opacity p-1"><Copy className="w-3 h-3" /></button>
                          </div>
                        </div>

                        {/* Detail */}
                        <div className="flex flex-col border-b border-slate-200 pb-2">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Detail (门牌/详细)</span>
                          <div className="flex justify-between items-center group">
                            <span className="text-sm font-medium text-slate-800">{results[0].detail}</span>
                            <button onClick={() => copyToClipboard(results[0].detail)} className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-blue-600 transition-opacity p-1"><Copy className="w-3 h-3" /></button>
                          </div>
                        </div>

                        {/* Zip */}
                        <div className="flex flex-col">
                          <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Zip Code (邮政编码)</span>
                          <div className="flex justify-between items-center group">
                            <span className="text-sm font-mono font-bold text-slate-800 bg-white px-2 py-0.5 rounded border border-slate-200 inline-block mt-1">{results[0].zip}</span>
                            <button onClick={() => copyToClipboard(results[0].zip)} className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-blue-600 transition-opacity p-1"><Copy className="w-3 h-3" /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <hr className="border-slate-100" />
                  
                  {/* Phone Section */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-green-50 rounded-full text-green-600">
                      <Settings className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-slate-500 font-medium">电话 (Phone)</p>
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-lg font-mono text-slate-800">{results[0].phone}</p>
                        <button onClick={() => copyToClipboard(results[0].phone)} className="text-slate-400 hover:text-blue-600"><Copy className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Table View */
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 font-semibold text-slate-700 w-16">ID</th>
                      <th className="px-4 py-3 font-semibold text-slate-700">姓名</th>
                      <th className="px-4 py-3 font-semibold text-slate-700">国家</th>
                      <th className="px-4 py-3 font-semibold text-slate-700">省/州 (State)</th>
                      <th className="px-4 py-3 font-semibold text-slate-700">城市 (City)</th>
                      <th className="px-4 py-3 font-semibold text-slate-700">街道 (Street)</th>
                      <th className="px-4 py-3 font-semibold text-slate-700">门牌 (Detail)</th>
                      <th className="px-4 py-3 font-semibold text-slate-700">邮编</th>
                      <th className="px-4 py-3 font-semibold text-slate-700">电话</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {results.map((row) => (
                      <tr key={row.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 font-mono text-slate-500">{row.id}</td>
                        <td className="px-4 py-3 font-medium text-slate-900">{row.name}</td>
                        <td className="px-4 py-3 text-slate-600">{row.country}</td>
                        <td className="px-4 py-3 text-slate-600">{row.state}</td>
                        <td className="px-4 py-3 text-slate-600">{row.city}</td>
                        <td className="px-4 py-3 text-slate-600 truncate max-w-[120px]" title={row.street}>{row.street}</td>
                        <td className="px-4 py-3 text-slate-600 truncate max-w-[100px]" title={row.detail}>{row.detail}</td>
                        <td className="px-4 py-3 font-mono text-slate-600">{row.zip}</td>
                        <td className="px-4 py-3 font-mono text-slate-600 whitespace-nowrap">{row.phone}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}