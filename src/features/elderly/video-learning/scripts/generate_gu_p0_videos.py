#!/usr/bin/env python3
"""
Digital Shaathi Phase 9 — Reproducible Gujarati P0 Educational Video Generator
Uses local Indic Tiny TTS Gujarati (CC BY 4.0), Pillow (Gujarati Sangam MN), and FFmpeg/FFprobe.
Supports --out-dir, --model-dir, --work-dir, and --pilot for isolated reproducibility testing.
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

FONT_GU = "/System/Library/Fonts/Supplemental/Gujarati Sangam MN.ttc"

BG_LIGHT = (248, 250, 252)
NAVY = (15, 42, 74)
TEAL = (13, 110, 110)
AMBER_BG = (254, 243, 199)
AMBER_BORDER = (180, 83, 9)
RED_BG = (254, 226, 226)
RED_BORDER = (185, 28, 28)
GREEN_BG = (220, 252, 231)
GREEN_BORDER = (21, 128, 61)
WHITE = (255, 255, 255)
SLATE = (51, 65, 85)
BORDER = (203, 213, 225)


def spoken_gu(text: str) -> str:
    replacements = [
        (r"\bUPI\b", "યુ પી આઈ"),
        (r"\bOTP\b", "ઓ ટી પી"),
        (r"\bPIN\b", "પિન"),
        (r"\bKYC\b", "કે વાય સી"),
        (r"\bHTTPS\b", "એચ ટી ટી પી એસ"),
        (r"\bWhatsApp\b", "વોટ્સએપ"),
        (r"\bDigiLocker\b", "ડિજિલોકર"),
        (r"\bUMANG\b", "ઉમંગ"),
        (r"\bmyScheme\b", "માય સ્કીમ"),
        (r"\bReview Payment\b", "રિવ્યુ પેમેન્ટ"),
        (r"digilocker\.gov\.in", "ડિજિલોકર ડોટ ગવ ડોટ ઇન"),
        (r"web\.umang\.gov\.in", "વેબ ડોટ ઉમંગ ડોટ ગવ ડોટ ઇન"),
        (r"myscheme\.gov\.in", "માય સ્કીમ ડોટ ગવ ડોટ ઇન"),
        (r"\.gov\.in", "ડોટ ગવ ડોટ ઇન"),
        (r"\b250\b", "બસો પચાસ"),
    ]
    out = text
    for pat, rep in replacements:
        out = re.sub(pat, rep, out, flags=re.IGNORECASE)
    return out


GU_LESSONS = [
    {
        "id": "vl-safe-upi",
        "topic": "ડિજિટલ ચુકવણી",
        "scenes": [
            {
                "sceneId": "s1-intro",
                "badge": "પાઠ 1 • પરિચય",
                "heading": "UPI વડે સુરક્ષિત ચુકવણી",
                "bullets": ["પ્રાપ્તકર્તાનું નામ તપાસો", "ચોક્કસ રકમની ખાતરી કરો", "તમારો UPI PIN ખાનગી રાખો"],
                "card": "પ્રેક્ટિસ મોડ — કોઈ અસલી પૈસા નહીં",
                "tone": "info",
                "caption": "ડિજિટલ સાથીમાં તમારું સ્વાગત છે. આ ટૂંકા પાઠમાં તમે સુરક્ષિત UPI ચુકવણી કરતાં, દરેક વિગત તપાસતાં અને નકલી રિફંડથી બચતાં શીખશો.",
            },
            {
                "sceneId": "s2-situation",
                "badge": "રોજિંદી પરિસ્થિતિ",
                "heading": "ડેમો કરિયાણા સ્ટોર પર ચુકવણી",
                "bullets": ["કાલ્પનિક દુકાન: ડેમો કરિયાણા સ્ટોર", "ચુકવણીની રકમ: 250 રૂપિયા", "પુષ્ટિ કરતા પહેલાં હંમેશા થોભો અને તપાસો"],
                "card": "ચુકવણી: ડેમો કરિયાણા સ્ટોર  |  રકમ: 250 રૂપિયા",
                "tone": "neutral",
                "caption": "ધારો કે તમે ડેમો કરિયાણા સ્ટોર પરથી 250 રૂપિયાનો સામાન ખરીદી રહ્યા છો. ચુકવણી કરતા પહેલાં શાંતિથી સ્ક્રીન પરની વિગત તપાસો.",
            },
            {
                "sceneId": "s3-steps",
                "badge": "સુરક્ષિત ચુકવણીના પગલાં",
                "heading": "નામ, રકમ અને સમીક્ષા તપાસો",
                "bullets": ["1. પ્રાપ્તકર્તાનું નામ તપાસો: ડેમો કરિયાણા સ્ટોર", "2. ચોક્કસ રકમ તપાસો: 250 રૂપિયા", "3. રકમ નીચે Review Payment બટન દબાવો", "4. UPI PIN ફક્ત પૈસા મોકલતી વખતે જ નાખો"],
                "card": "બટન: Review Payment  ->  પ્રેક્ટિસ ચુકવણીની પુષ્ટિ કરો",
                "tone": "safe",
                "caption": "સૌપ્રથમ તપાસો કે પ્રાપ્તકર્તાનું નામ ડેમો કરિયાણા સ્ટોર છે. પછી રકમ 250 રૂપિયા છે તે તપાસો. ત્યારબાદ રકમ નીચે Review Payment બટન દબાવો. UPI PIN ફક્ત તમે પૈસા મોકલતા હોવ ત્યારે જ નાખો અને કોઈને બતાવશો નહીં.",
            },
            {
                "sceneId": "s4-mistake",
                "badge": "આ ભૂલથી બચો",
                "heading": "પૈસા લેવા માટે PIN ની જરૂર નથી",
                "bullets": ["ઠગ લોકો નકલી રિફંડ વિનંતી મોકલે છે", "પૈસા મેળવવામાં ક્યારેય PIN લાગતો નથી", "અજાણી વિનંતીને તરત જ નકારી કાઢો"],
                "card": "ચેતવણી: પૈસા કે રિફંડ મેળવવા ક્યારેય UPI PIN ન નાખો!",
                "tone": "warn",
                "caption": "આ સામાન્ય છેતરપિંડીથી સાવધાન રહો. સ્ક્રીન પર ચેતવણી છે કે સામાન્ય ચુકવણી કે રિફંડ મેળવવા માટે UPI PIN નાખવાની જરૂર હોતી નથી. જો કોઈ પૈસા મોકલવાના નામે PIN માંગે, તો તરત જ ના પાડી દો.",
            },
            {
                "sceneId": "s5-takeaway",
                "badge": "મુખ્ય સુરક્ષા નિયમ",
                "heading": "તપાસો, સુરક્ષિત રાખો અને ખાતરી કરો",
                "bullets": ["દર વખતે નામ અને રકમ ફરીથી તપાસો", "તમારો UPI PIN કે OTP કોઈને પણ ન આપો", "તમારી ટ્રાન્ઝેક્શન હિસ્ટ્રી જાતે તપાસો"],
                "card": "યાદ રાખો: તમારો UPI PIN ફક્ત તમારા માટે જ છે.",
                "tone": "safe",
                "caption": "ત્રણ સુવર્ણ નિયમો યાદ રાખો: હંમેશા નામ અને રકમ તપાસો, તમારો UPI PIN કે OTP કોઈની સાથે શેર ન કરો અને તમારી ટ્રાન્ઝેક્શન હિસ્ટ્રીમાં સ્થિતિ જાતે તપાસો.",
            },
            {
                "sceneId": "s6-practice",
                "badge": "આગળનું પગલું",
                "heading": "સુરક્ષિત UPI સિમ્યુલેટરમાં અભ્યાસ કરો",
                "bullets": ["સુરક્ષિત UPI ચુકવણી પ્રેક્ટિસ ખોલો", "કાલ્પનિક સ્કેન અને પે અજમાવો", "કોઈ અસલી બેંક કે પૈસા જોડાતા નથી"],
                "card": "ડિજિટલ સાથી -> સુરક્ષિત UPI ચુકવણી પ્રેક્ટિસ",
                "tone": "info",
                "caption": "હવે તમે અભ્યાસ માટે તૈયાર છો. તમારી ગતિએ સુરક્ષિત પ્રેક્ટિસ કરવા માટે ડિજિટલ સાથીમાં સુરક્ષિત UPI ચુકવણી પ્રેક્ટિસ ખોલો.",
            },
        ],
    },
    {
        "id": "vl-whatsapp-calls",
        "topic": "સંપર્ક અને કૉલ",
        "scenes": [
            {
                "sceneId": "s1-intro",
                "badge": "પાઠ 2 • પરિચય",
                "heading": "WhatsApp અને વિડિયો કૉલ",
                "bullets": ["પરિવારના જાણીતા સંપર્ક ઓળખો", "સ્પષ્ટ વિડિયો કૉલ કરતા શીખો", "શંકાસ્પદ લિંક અને સંદેશા ઓળખો"],
                "card": "કાલ્પનિક ઉદાહરણ — કોઈ અસલી નંબર નહીં",
                "tone": "info",
                "caption": "ડિજિટલ સાથીમાં તમારું સ્વાગત છે. આ પાઠમાં તમે પરિવાર સાથે વિડિયો કૉલ કરતાં અને WhatsApp પર શંકાસ્પદ સંદેશાઓથી સુરક્ષિત રહેતાં શીખશો.",
            },
            {
                "sceneId": "s2-situation",
                "badge": "રોજિંદી પરિસ્થિતિ",
                "heading": "સેવ કરેલા પરિવારજનને કૉલ કરવો",
                "bullets": ["સેવ કરેલું નામ જુઓ: આશા મહેતા", "ખાતરી કરો કે આ તમારો જાણીતો સંપર્ક છે", "અજાણ્યા નંબરોના સંદેશા પર ઉતાવળ ન કરો"],
                "card": "સંપર્ક: આશા મહેતા (પરિવાર)  |  સેવ કરેલ સંપર્ક",
                "tone": "neutral",
                "caption": "જ્યારે તમે ચેટ લિસ્ટ ખોલો, ત્યારે તમારા સેવ કરેલા પરિવારના સંપર્ક જેમ કે કાલ્પનિક નામ આશા મહેતા જુઓ. કોઈ પણ અંગત વાત શેર કરતા પહેલાં નામની ખાતરી કરો.",
            },
            {
                "sceneId": "s3-steps",
                "badge": "વિડિયો કૉલના પગલાં",
                "heading": "વિડિયો કૉલ શરૂ અને પૂરો કરો",
                "bullets": ["1. તમારા પરિચિત સંપર્કની ચેટ ખોલો", "2. ઉપર જમણી બાજુ વિડિયો કેમેરા આઇકન દબાવો", "3. સારા પ્રકાશમાં ફોન આરામથી પકડો", "4. વાત પૂરી થાય એટલે લાલ બટન દબાવી કૉલ બંધ કરો"],
                "card": "ઉપર: [વિડિયો કેમેરા આઇકન]  |  કૉલ બંધ: [લાલ બટન]",
                "tone": "safe",
                "caption": "વિડિયો કૉલ કરવા માટે ચેટ ખોલો અને ઉપર જમણી બાજુએ આવેલા વિડિયો કેમેરા આઇકન પર ટેપ કરો. સારા પ્રકાશમાં બેસો જેથી પરિવાર તમને સ્પષ્ટ જોઈ શકે. વાત પૂરી થાય એટલે લાલ બટન દબાવી કૉલ બંધ કરો.",
            },
            {
                "sceneId": "s4-mistake",
                "badge": "આ ભૂલથી બચો",
                "heading": "અજાણી લિંક અને ઉતાવળથી બચો",
                "bullets": ["ઈનામ, KYC કે પાર્સલની લિંક પર ક્યારેય ટેપ ન કરો", "પૈસાની માંગની સીધા કૉલ દ્વારા ખાતરી કરો", "OTP કે સ્ક્રીન શેરિંગ ક્યારેય આપશો નહીં"],
                "card": "ચેતવણી: અચાનક લિંક કે પૈસાની માંગ? થોભો અને સીધો કૉલ કરો!",
                "tone": "warn",
                "caption": "અજાણી લિંક કે અચાનક પૈસા માંગતા સંદેશાઓથી સાવધાન રહો, ભલે તેઓ પરિચિત હોવાનો દાવો કરે. અજાણી લિંક ખોલશો નહીં અને સીધા સેવ કરેલા નંબર પર કૉલ કરીને ખાતરી કરો.",
            },
            {
                "sceneId": "s5-takeaway",
                "badge": "મુખ્ય સુરક્ષા નિયમ",
                "heading": "બ્લોક કરો, રિપોર્ટ કરો અને ગોપનીયતા જાળવો",
                "bullets": ["શંકાસ્પદ ચેટને બ્લોક અને રિપોર્ટ કરો", "ચકાસ્યા વિના કોઈ સમાચાર ફોરવર્ડ ન કરો", "અંગત દસ્તાવેજો ચેટ એપ પર શેર ન કરો"],
                "card": "યાદ રાખો: શંકા હોય તો ટેપ ન કરો અને ફોરવર્ડ ન કરો.",
                "tone": "safe",
                "caption": "જો કોઈ સંદેશ શંકાસ્પદ લાગે, તો બ્લોક અને રિપોર્ટ વિકલ્પનો ઉપયોગ કરો. ચકાસ્યા વિના કોઈ સંદેશ આગળ મોકલશો નહીં અને તમારા અંગત દસ્તાવેજો સુરક્ષિત રાખો.",
            },
            {
                "sceneId": "s6-practice",
                "badge": "આગળનું પગલું",
                "heading": "સ્કેમ અને WhatsApp અભ્યાસ ખોલો",
                "bullets": ["સુરક્ષિત રહેવાનો અભ્યાસ અજમાવો", "સ્કેમ કૉલ અને સાચું કે ખોટું? જુઓ", "તમારી ગતિએ આત્મવિશ્વાસ વધારો"],
                "card": "ડિજિટલ સાથી -> સ્કેમ કૉલ અને સાચું કે ખોટું?",
                "tone": "info",
                "caption": "તમે જે શીખ્યા છો તેનો અભ્યાસ કરવા માટે ડિજિટલ સાથીમાં WhatsApp અને સાયબર સુરક્ષા પ્રવૃત્તિઓ અજમાવો.",
            },
        ],
    },
    {
        "id": "vl-government-services",
        "topic": "સરકારી સેવાઓ",
        "scenes": [
            {
                "sceneId": "s1-intro",
                "badge": "પાઠ 3 • પરિચય",
                "heading": "સત્તાવાર સરકારી ડિજિટલ સેવાઓ",
                "bullets": ["DigiLocker, UMANG અને myScheme સમજો", "અસલી .gov.in વેબસાઇટ ઓળખો", "તમારા ઓળખ દસ્તાવેજો સુરક્ષિત રાખો"],
                "card": "શૈક્ષણિક માર્ગદર્શિકા — ફક્ત કાલ્પનિક ઉદાહરણો",
                "tone": "info",
                "caption": "ડિજિટલ સાથીમાં તમારું સ્વાગત છે. આ પાઠમાં તમે ભારતના ત્રણ સત્તાવાર સરકારી પ્લેટફોર્મ DigiLocker, UMANG અને myScheme વિશે અને નકલી વેબસાઇટથી બચતાં શીખશો.",
            },
            {
                "sceneId": "s2-situation",
                "badge": "ત્રણ સત્તાવાર પોર્ટલ",
                "heading": "DigiLocker, UMANG અને myScheme",
                "bullets": ["DigiLocker: સરકારી દસ્તાવેજોની ડિજિટલ કોપી રાખો", "UMANG: એક જગ્યાએ ઘણી સરકારી સેવાઓ વાપરો", "myScheme: સરકારી કલ્યાણ યોજનાઓની માહિતી મેળવો"],
                "card": "સત્તાવાર વેબસાઇટના અંતે .gov.in હોય છે",
                "tone": "neutral",
                "caption": "DigiLocker નાગરિકોને ડિજિટલ દસ્તાવેજો સુરક્ષિત રાખવામાં મદદ કરે છે. UMANG એક જગ્યાએ ઘણી સરકારી સેવાઓ આપે છે. myScheme સરકારી યોજનાઓની માહિતી શોધવામાં મદદ કરે છે.",
            },
            {
                "sceneId": "s3-steps",
                "badge": "ઓળખ કેવી રીતે કરવી",
                "heading": "સત્તાવાર વેબસાઇટનું સરનામું તપાસો",
                "bullets": ["1. સરનામાંની શરૂઆતમાં https:// અને અંતે .gov.in જુઓ", "2. DigiLocker: digilocker.gov.in", "3. UMANG: web.umang.gov.in", "4. myScheme: myscheme.gov.in"],
                "card": "હંમેશા સત્તાવાર .gov.in વેબસાઇટ જાતે ખોલો.",
                "tone": "safe",
                "caption": "હંમેશા વેબસાઇટનું સરનામું ધ્યાનથી તપાસો. અસલી ભારતીય સરકારી પોર્ટલ HTTPS અને અંતે .gov.in વાપરે છે, જેમ કે digilocker.gov.in, web.umang.gov.in અને myscheme.gov.in.",
            },
            {
                "sceneId": "s4-mistake",
                "badge": "આ ભૂલથી બચો",
                "heading": "નકલી KYC અને દસ્તાવેજની માંગથી બચો",
                "bullets": ["અજાણ્યા લોકોને આધાર કે પાનની ફોટો ન મોકલો", "પેન્શન કે કાર્ડ બંધ થવાની ધમકીવાળા સંદેશા અવગણો", "અપ્રમાણિત એજન્ટને કોઈ ફી ન ચૂકવો"],
                "card": "ચેતવણી: ડિજિટલ સાથી ક્યારેય આધાર, પાન કે પાસવર્ડ માંગતું નથી.",
                "tone": "warn",
                "caption": "પેન્શન બંધ થવાનો ડર બતાવતા અજાણ્યા કૉલ કે સંદેશ પર ક્યારેય આધાર, પાનની ફોટો કે OTP શેર કરશો નહીં. ડિજિટલ સાથી ફક્ત શીખવાની માર્ગદર્શિકા છે અને ક્યારેય ઓળખ નંબર કે પાસવર્ડ માંગતું નથી.",
            },
            {
                "sceneId": "s5-takeaway",
                "badge": "મુખ્ય સુરક્ષા નિયમ",
                "heading": "જાતે તપાસો, સુરક્ષિત રહો",
                "bullets": ["ફક્ત સત્તાવાર .gov.in પોર્ટલ કે એપ વાપરો", "શંકા હોય તો પરિવારના વિશ્વાસુ સભ્યને પૂછો", "યોજનાની પાત્રતા ફક્ત સત્તાવાર પોર્ટલ પર જ નક્કી થાય છે"],
                "card": "યાદ રાખો: સત્તાવાર સાઇટ .gov.in પર હોય છે — OTP શેર ન કરો.",
                "tone": "safe",
                "caption": "હંમેશા સત્તાવાર .gov.in પોર્ટલ સીધા ખોલો, શંકા હોય ત્યારે પરિવારજનની મદદ લો અને યાદ રાખો કે યોજનાની પાત્રતા ફક્ત સત્તાવાર પોર્ટલ પર જ નક્કી થાય છે.",
            },
            {
                "sceneId": "s6-practice",
                "badge": "આગળનું પગલું",
                "heading": "સરકારી સેવાઓ માર્ગદર્શિકા જુઓ",
                "bullets": ["ડિજિટલ સાથીમાં સરકારી ડિજિટલ સેવાઓ શીખો ખોલો", "કાલ્પનિક દસ્તાવેજ કાર્ડ સુરક્ષિત રીતે જુઓ", "તૈયાર હોવ ત્યારે ચકાસાયેલ સત્તાવાર લિંક વાપરો"],
                "card": "ડિજિટલ સાથી -> સરકારી ડિજિટલ સેવાઓ શીખો",
                "tone": "info",
                "caption": "કાલ્પનિક ઉદાહરણો જોવા અને ચકાસાયેલ સત્તાવાર લિંક મેળવવા માટે ડિજિટલ સાથીમાં સરકારી ડિજિટલ સેવાઓ શીખો ખોલો.",
            },
        ],
    },
]


def fmt_vtt_time(seconds: float) -> str:
    ms_total = int(round(seconds * 1000))
    hrs = ms_total // 3600000
    ms_total %= 3600000
    mins = ms_total // 60000
    ms_total %= 60000
    secs = ms_total // 1000
    ms = ms_total % 1000
    return f"{hrs:02d}:{mins:02d}:{secs:02d}.{ms:03d}"


def get_duration(path: Path) -> float:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        text=True,
    ).strip()
    return float(out)


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split(" ")
    lines = []
    cur = ""
    for w in words:
        cand = f"{cur} {w}".strip()
        bbox = draw.textbbox((0, 0), cand, font=font)
        if bbox[2] - bbox[0] <= max_width or not cur:
            cur = cand
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def render_slide(lesson: dict, scene: dict, out_png: Path, step_idx: int, total_steps: int) -> None:
    W, H = 1280, 720
    img = Image.new("RGB", (W, H), BG_LIGHT)
    draw = ImageDraw.Draw(img)

    draw.rectangle([0, 0, W, 88], fill=NAVY)
    f_brand = ImageFont.truetype(FONT_GU, 28)
    f_topic = ImageFont.truetype(FONT_GU, 22)
    draw.text((48, 26), "ડિજિટલ સાથી • સુરક્ષિત શિક્ષણ", font=f_brand, fill=WHITE)
    topic_txt = f"{lesson['topic']}  ({step_idx}/{total_steps})"
    tb = draw.textbbox((0, 0), topic_txt, font=f_topic)
    draw.text((W - 48 - (tb[2] - tb[0]), 30), topic_txt, font=f_topic, fill=(186, 230, 253))

    draw.rounded_rectangle([48, 116, W - 48, H - 56], radius=22, fill=WHITE, outline=BORDER, width=2)

    f_badge = ImageFont.truetype(FONT_GU, 22)
    badge_txt = scene["badge"]
    bb = draw.textbbox((0, 0), badge_txt, font=f_badge)
    bw = (bb[2] - bb[0]) + 36
    draw.rounded_rectangle([88, 146, 88 + bw, 192], radius=12, fill=(224, 242, 254))
    draw.text((106, 156), badge_txt, font=f_badge, fill=NAVY)

    f_head = ImageFont.truetype(FONT_GU, 38)
    y = 216
    for line in wrap_text(draw, scene["heading"], f_head, W - 180):
        draw.text((88, y), line, font=f_head, fill=NAVY)
        y += 52

    y += 14
    f_bullet = ImageFont.truetype(FONT_GU, 26)
    for b_txt in scene["bullets"]:
        draw.ellipse([94, y + 12, 108, y + 26], fill=TEAL)
        for line in wrap_text(draw, b_txt, f_bullet, W - 220):
            draw.text((126, y), line, font=f_bullet, fill=SLATE)
            y += 38
        y += 10

    tone = scene["tone"]
    if tone == "warn":
        c_bg, c_border, c_fg = RED_BG, RED_BORDER, (127, 29, 29)
    elif tone == "safe":
        c_bg, c_border, c_fg = GREEN_BG, GREEN_BORDER, (20, 83, 45)
    elif tone == "neutral":
        c_bg, c_border, c_fg = AMBER_BG, AMBER_BORDER, (120, 53, 15)
    else:
        c_bg, c_border, c_fg = (224, 242, 254), (3, 105, 161), NAVY

    draw.rounded_rectangle([88, H - 168, W - 88, H - 84], radius=16, fill=c_bg, outline=c_border, width=3)
    f_card = ImageFont.truetype(FONT_GU, 25)
    card_lines = wrap_text(draw, scene["card"], f_card, W - 220)
    cy = H - 144 if len(card_lines) == 1 else H - 156
    for cl in card_lines[:2]:
        draw.text((112, cy), cl, font=f_card, fill=c_fg)
        cy += 34

    img.save(out_png, "PNG")


def main():
    parser = argparse.ArgumentParser(description="Generate Gujarati P0 educational videos for Digital Shaathi")
    parser.add_argument("--out-dir", default="public/videos/elderly", help="Output directory for MP4/VTT")
    parser.add_argument("--model-dir", default="/tmp/gu_tts_model", help="Path to indic-tiny-tts-gujarati model")
    parser.add_argument("--work-dir", default="/tmp/gu_media_work", help="Temporary intermediate render dir")
    parser.add_argument("--pilot", action="store_true", help="Render only scene 1 of vl-safe-upi for reproducibility check")
    args = parser.parse_args()

    out_dir = Path(args.out_dir)
    work_dir = Path(args.work_dir)
    model_dir = Path(args.model_dir)

    sys.path.insert(0, str(model_dir))
    from indic_tiny_tts import TinyTTSOnnx

    out_dir.mkdir(parents=True, exist_ok=True)
    work_dir.mkdir(parents=True, exist_ok=True)
    model = TinyTTSOnnx.from_pretrained(str(model_dir), threads=2)

    lessons = GU_LESSONS[:1] if args.pilot else GU_LESSONS
    for lesson in lessons:
        lesson_id = lesson["id"]
        ed_work = work_dir / lesson_id
        ed_work.mkdir(parents=True, exist_ok=True)
        seg_files = []
        vtt_cues = []
        cur_t = 0.0

        scenes = lesson["scenes"][:1] if args.pilot else lesson["scenes"]
        for idx, scene in enumerate(scenes, start=1):
            slide_png = ed_work / f"scene_{idx}.png"
            wav_path = ed_work / f"scene_{idx}.wav"
            seg_mp4 = ed_work / f"scene_{idx}.mp4"

            render_slide(lesson, scene, slide_png, idx, len(lesson["scenes"]))
            spoken = spoken_gu(scene["caption"])
            audio = model.synthesize(spoken, voice="female", speed=0.94, seed=10)
            if not audio.size or not np.isfinite(audio).all() or np.max(np.abs(audio)) < 0.01:
                raise ValueError(f"Invalid Gujarati audio for {lesson_id}/{scene['sceneId']}")

            subprocess.run(
                [
                    "ffmpeg", "-nostdin", "-y", "-v", "error",
                    "-f", "f32le", "-ar", str(model.sample_rate), "-ac", "1", "-i", "pipe:0",
                    "-af", "loudnorm=I=-17:TP=-1.5:LRA=7",
                    str(wav_path),
                ],
                input=audio.astype("<f4").tobytes(),
                check=True,
            )

            audio_dur = get_duration(wav_path)
            seg_dur = round(audio_dur + 0.6, 3)

            subprocess.run(
                [
                    "ffmpeg", "-y", "-v", "error",
                    "-loop", "1", "-i", str(slide_png),
                    "-i", str(wav_path),
                    "-t", f"{seg_dur:.3f}",
                    "-vf", "scale=1280:720,format=yuv420p",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-r", "24",
                    "-c:a", "aac", "-b:a", "96k", "-ar", "44100", "-ac", "1",
                    "-af", "apad",
                    str(seg_mp4),
                ],
                check=True,
            )
            seg_files.append(seg_mp4)
            vtt_cues.append((cur_t, cur_t + audio_dur, scene["caption"]))
            cur_t += seg_dur

        concat_list = ed_work / "concat.txt"
        with open(concat_list, "w", encoding="utf-8") as f:
            for sf in seg_files:
                f.write(f"file '{sf}'\n")

        out_mp4 = out_dir / f"{lesson_id}-gu.mp4"
        subprocess.run(
            [
                "ffmpeg", "-y", "-v", "error",
                "-f", "concat", "-safe", "0", "-i", str(concat_list),
                "-c", "copy", "-movflags", "+faststart",
                str(out_mp4),
            ],
            check=True,
        )

        out_vtt = out_dir / f"{lesson_id}-gu.vtt"
        with open(out_vtt, "w", encoding="utf-8") as f:
            f.write("WEBVTT\n\n")
            for i, (start, end, txt) in enumerate(vtt_cues, start=1):
                f.write(f"{i}\n{fmt_vtt_time(start)} --> {fmt_vtt_time(end)}\n{txt}\n\n")

        actual_dur = get_duration(out_mp4)
        size_bytes = out_mp4.stat().st_size
        print(json.dumps({
            "lessonId": lesson_id,
            "language": "gu",
            "videoFile": out_mp4.name,
            "vttFile": out_vtt.name,
            "durationSeconds": round(actual_dur, 2),
            "fileSizeBytes": size_bytes,
        }), flush=True)


if __name__ == "__main__":
    main()
