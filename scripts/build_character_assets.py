"""Create approved WebP derivatives; never overwrite private source PNGs."""
import argparse
from pathlib import Path
from PIL import Image

CHARACTERS = {"00151":"springFlowerSeller","00152":"seamstress","00153":"clogCourier","00154":"pastryGirl","00155":"ferryGirl","00156":"tavernGirl","00157":"bellGirl","00158":"glassGirl","00159":"flagGirl","00160":"cauldronCook","00161":"shieldPage","00162":"starChartApprentice","00163":"lanternScout","00164":"noviceSwordDancer","00165":"treasureAppraiser","00166":"trumpetApprentice","00167":"meteorArcher","00168":"tinyHammerHero","00169":"balloonExplorer","00170":"whiteWingWarder","00171":"moonRabbitGirl","00172":"cloudSheepGirl","00173":"nutSquirrelGirl","00174":"pearlMermaid","00175":"windChimeFoxGirl","00176":"hatterCatGirl","00177":"flowerCrownElf","00178":"sandSeaWolfGirl","00179":"stardustDevil","00180":"amberHornDragonGirl","00181":"courtMaid","00182":"rosePerfumer","00183":"winemaker","00184":"femaleCaptain","00185":"whiteGloveButler","00186":"tavernDiva","00187":"silverKnight","00188":"redRoseLady","00189":"palaceMage","00190":"maskedPhantomThief","00191":"teahouseOwner","00192":"scarletParasolArtist","00193":"biwaPlayer","00194":"blackHairedSwordswoman","00195":"jadeApothecary","00196":"foreignDancer","00197":"snowCamelliaMaiden","00198":"hundredFlowerCourtesan","00199":"goldenFanStrategist","00200":"crimsonWarlord","00201":"whiteSnakeBeauty","00202":"blackPantherWarrior","00203":"butterflyFairy","00204":"coralMermaid","00205":"darkElfBeauty","00206":"whiteWolfHunter","00207":"moonlightVampire","00208":"fallenAngelDiva","00209":"nineTailedFox","00210":"azureDragonPrincess","00118":"sparrow","00119":"tanuki","00120":"flyingSquirrel","00121":"firefly","00122":"pillBug","00123":"katydid","00124":"sikaDeer","00125":"kingfisher","00126":"rhinocerosBeetle","00127":"stagBeetle","00128":"takoyakiVendor","00129":"goldfishGirl","00130":"ramuneVendor","00131":"maskVendor","00132":"cottonCandyVendor","00133":"hyottoko","00134":"fireworksMaker","00135":"mikoshiBearer","00136":"taikoDrummer","00137":"kaguraMaiden","00138":"lanternBoy","00139":"ghostSandals","00140":"karakasa","00141":"candyApple","00142":"pinwheelSpirit","00143":"origamiCrane","00144":"daruma","00145":"manekiNeko","00146":"lionDancer","00147":"goldfishDragon","00148":"chronoa","00149":"bastet","00150":"estelle","00088":"chick","00089":"squirrel","00090":"hedgehog","00091":"mole","00092":"duck","00093":"piglet","00094":"hen","00095":"boar","00096":"alpaca","00097":"kangaroo","00098":"bakersDaughter","00099":"woodcutter","00100":"fisher","00101":"laundryGirl","00102":"postman","00103":"drunkard","00104":"blacksmith","00105":"innkeeper","00106":"bard","00107":"dancer","00108":"candleBoy","00109":"jarFrog","00110":"cottonCloud","00111":"walkingCactus","00112":"ghostBroom","00113":"pebble","00114":"gemHermitCrab","00115":"balloonFish","00116":"clockworkBeetle","00117":"spellbook","00074":"celestia","00075":"mireia","00076":"lynette","00077":"calicoCat","00078":"shibaDog","00079":"whiteRabbit","00080":"bat","00081":"farmer","00082":"villageGirl","00083":"merchant","00084":"willOWisp","00085":"ghost","00086":"poisonMushroom","00087":"ogre","00061":"teito","00062":"rihito","00063":"sho","00064":"shogiClubMember","00065":"libraryCommittee","00066":"ordinaryStudent","00067":"judoClubMember","00068":"soccerClubMember","00069":"baseballClubMember",'00060':'mika','00070':'archeterna','00071':'lucia','00072':'mirua','00073':'valeria','00038':'kobold','00039':'mandragora','00040':'metalSpider','00041':'apprenticeSwordsman','00042':'apprenticeMage','00043':'foxCub','00044':'yuito','00045':'iori','00046':'kyudoGirl','00047':'trackGirl','00048':'delinquent','00049':'skeleton','00050':'lizardman','00051':'killerBee','00052':'mimic','00053':'thief','00054':'nun','00055':'owl','00056':'highMage','00057':'kotone','00058':'shion','00059':'kanade','00034':'luna','00035':'meilin','00036':'lucrezia','00037':'melusine','00031':'lichLord','00032':'iceWitch','00033':'magicGolem','00016':'knight','00017':'archer','00018':'mage','00019':'slime','00020':'goblin','00021':'orc','00022':'golem','00023':'hamster','00024':'dragon','00025':'heavyKnight', '00028':'hathor','00029':'baal','00030':'nandi','00026':'nagi','00027':'yuzu','00500': 'king', '00501':'valkyrie', '00502':'evilKing', '00503':'lucifer', '00001': 'mikoto', '00002': 'adamantiteGolem', '00003': 'goldenBehemoth', '00004': 'ironGolem', '00005': 'stoneTurtle', '00006': 'shieldSoldier', '00007': 'gargoyle', '00008': 'royalGuard', '00009': 'kirin', '00010': 'fenrir', '00011': 'dullahan', '00012': 'kunoichi', '00013': 'wyvern', '00014': 'bandit', '00015': 'wolf'}
SIZES = {'piece': (384, 384), 'art': (512, 850), 'face': (512, 512), 'attack': (850, 850)}
ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source_dir', type=Path)
    parser.add_argument('--kinds', nargs='+', choices=SIZES, default=['piece', 'art'], help='Convert only selected roles; existing adopted assets stay untouched.')
    parser.add_argument('--characters', nargs='+', choices=CHARACTERS, default=['00001'])
    args = parser.parse_args()
    for number in args.characters:
        key = CHARACTERS[number]
        for kind in args.kinds:
            size = SIZES[kind]
            sources = list(args.source_dir.glob(f'{number}*_{kind}.png'))
            if len(sources) != 1:
                parser.error(f'Expected one {number}*_{kind}.png')
            image = Image.open(sources[0]).convert('RGBA')
            image.thumbnail(size, Image.Resampling.LANCZOS)
            target = ROOT / 'assets' / 'characters' / number / f'{number}_{key}_{kind}.webp'
            target.parent.mkdir(parents=True, exist_ok=True)
            image.save(target, 'WEBP', quality=86, method=6)
            print(f'{target.relative_to(ROOT)}: {target.stat().st_size:,} bytes')


if __name__ == '__main__':
    main()
