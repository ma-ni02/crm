import imgAvatar from "../../imports/ファン一覧＞ファンステータスUsers/df64d2b4ffd428fff51ab805342df8c90a791cc5.png";
import { DisplayPattern, PATTERN_STATUSES } from '../context/PatternContext';

export type Fan = {
  id: string;
  avatar: string;
  displayName: string;
  fullName: string;
  email: string;
  usageStatuses: string[];
  role: string[];
  membershipFee: string;
  lastLogin: string;
  score: number;
  memo: string;
  paymentStatuses: string[];
};

export { PATTERN_STATUSES };

export const mockFansByPattern: Record<DisplayPattern, Fan[]> = {
  'community-only': [
    { id: '1GB829', avatar: imgAvatar, displayName: 'みき', fullName: '菊本美樹', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['事前登録中'], role: ['管理者'], membershipFee: '2026/01/18 16:50', lastLogin: '2026/01/18 16:50', score: 92, memo: '積極的に関与しない', paymentStatuses: ['決済未登録'] },
    { id: '1GB833', avatar: imgAvatar, displayName: 'なおき', fullName: '伊藤直樹', email: 'naoki.ito@example.com', usageStatuses: ['事前登録中'], role: ['会員'], membershipFee: '2026/04/10 13:45', lastLogin: '2026/04/15 12:00', score: 65, memo: '様子見中', paymentStatuses: ['決済未登録'] },
    { id: '1GB829', avatar: imgAvatar, displayName: 'さとし', fullName: '明野きとし', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['招待中'], role: ['会員', '公式'], membershipFee: '2026/04/01 10:30', lastLogin: '2026/04/01 10:30', score: 88, memo: 'フォローアップが必要事項', paymentStatuses: ['決済未登録'] },
    { id: '1GB836', avatar: imgAvatar, displayName: 'さくら', fullName: '小川桜', email: 'sakura.ogawa@example.com', usageStatuses: ['招待中'], role: ['会員'], membershipFee: '2026/04/05 15:10', lastLogin: '2026/04/18 11:20', score: 72, memo: '招待メール送信済み', paymentStatuses: ['決済未登録'] },
    { id: '1GB829', avatar: imgAvatar, displayName: 'ゆみこ', fullName: '佐藤由美子', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['招待済', 'コミュニティ利用中'], role: ['会員'], membershipFee: '2026/02/15 09:45', lastLogin: '2026/02/15 09:45', score: 70, memo: '先週ミーティングを完了', paymentStatuses: ['定期支払い中'] },
    { id: '1GB840', avatar: imgAvatar, displayName: 'かな', fullName: '加藤香奈', email: 'kana.kato@example.com', usageStatuses: ['招待済', 'コミュニティ利用中'], role: ['会員'], membershipFee: '2026/03/20 10:45', lastLogin: '2026/04/20 13:00', score: 74, memo: '最近参加', paymentStatuses: ['定期支払い中'] },
    { id: '1GB829', avatar: imgAvatar, displayName: 'トラ', fullName: '今川瑛司', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['コミュニティ利用中'], role: ['会員'], membershipFee: '2026/03/10 15:20', lastLogin: '2026/03/10 15:20', score: 95, memo: '大切なメモをかき込む', paymentStatuses: ['定期支払い中'] },
    { id: '1GB837', avatar: imgAvatar, displayName: 'ゆうた', fullName: '松本雄太', email: 'yuta.matsumoto@example.com', usageStatuses: ['コミュニティ利用中'], role: ['管理者'], membershipFee: '2026/01/10 08:00', lastLogin: '2026/04/23 09:15', score: 98, memo: 'システム管理担当', paymentStatuses: ['定期支払い中'] },
    { id: '1GB829', avatar: imgAvatar, displayName: 'あかゆき', fullName: '田辺ミレヒ', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['退会予定'], role: ['会員'], membershipFee: '2026/03/25 09:00', lastLogin: '2026/03/25 09:00', score: 85, memo: '何以外に科料月間中', paymentStatuses: ['定期支払い停止中'] },
    { id: '1GB838', avatar: imgAvatar, displayName: 'えみ', fullName: '木村恵美', email: 'emi.kimura@example.com', usageStatuses: ['退会済'], role: ['会員'], membershipFee: '2026/03/01 12:30', lastLogin: '2026/04/10 15:45', score: 60, memo: '退会手続き中', paymentStatuses: ['定期支払い停止中'] },
  ],
  'service-only': [
    { id: '1GB829', avatar: imgAvatar, displayName: 'けんじ', fullName: '田口賢司', email: '-', usageStatuses: ['サービス販売購入者'], role: ['会員'], membershipFee: '-', lastLogin: '-', score: 0, memo: 'サービスに不必要する文言', paymentStatuses: ['サービス販売決済完了'] },
    { id: '1GB835', avatar: imgAvatar, displayName: 'ひろし', fullName: '中村博', email: '-', usageStatuses: ['サービス販売購入者'], role: ['会員'], membershipFee: '-', lastLogin: '-', score: 0, memo: '購入者のみ', paymentStatuses: ['サービス販売決済完了'] },
    { id: '1GB841', avatar: imgAvatar, displayName: 'だいき', fullName: '斉藤大輝', email: 'daiki.saito@example.com', usageStatuses: ['サービス販売購入者'], role: ['会員'], membershipFee: '2026/01/30 16:20', lastLogin: '2026/04/23 10:50', score: 91, memo: '熱心な参加者', paymentStatuses: ['サービス販売決済完了'] },
    { id: '1GB829', avatar: imgAvatar, displayName: 'あかゆき', fullName: '田辺ミレヒ', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['退会予定'], role: ['会員'], membershipFee: '2026/03/25 09:00', lastLogin: '2026/03/25 09:00', score: 85, memo: '退会検討中', paymentStatuses: ['サービス販売決済失敗'] },
    { id: '1GB838', avatar: imgAvatar, displayName: 'えみ', fullName: '木村恵美', email: 'emi.kimura@example.com', usageStatuses: ['退会済'], role: ['会員'], membershipFee: '2026/03/01 12:30', lastLogin: '2026/04/10 15:45', score: 60, memo: '退会手続き完了', paymentStatuses: ['サービス販売決済完了'] },
  ],
  'service-and-community': [
    { id: '1GB829', avatar: imgAvatar, displayName: 'みき', fullName: '菊本美樹', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['事前登録中', 'サービス販売購入者'], role: ['管理者'], membershipFee: '2026/01/18 16:50', lastLogin: '2026/01/18 16:50', score: 92, memo: '積極的に関与しない', paymentStatuses: ['定期支払い中', 'サービス販売決済完了'] },
    { id: '1GB833', avatar: imgAvatar, displayName: 'なおき', fullName: '伊藤直樹', email: 'naoki.ito@example.com', usageStatuses: ['事前登録中', 'サービス販売購入者'], role: ['会員'], membershipFee: '2026/04/10 13:45', lastLogin: '2026/04/15 12:00', score: 65, memo: '様子見中', paymentStatuses: ['決済未登録'] },
    { id: '1GB829', avatar: imgAvatar, displayName: 'トラ', fullName: '今川瑛司', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['コミュニティ利用中', 'サービス販売購入者'], role: ['会員'], membershipFee: '2026/03/10 15:20', lastLogin: '2026/03/10 15:20', score: 95, memo: '大切なメモをかき込む', paymentStatuses: ['定期支払い中', 'サービス販売決済完了'] },
    { id: '1GB837', avatar: imgAvatar, displayName: 'ゆうた', fullName: '松本雄太', email: 'yuta.matsumoto@example.com', usageStatuses: ['コミュニティ利用中', 'サービス販売購入者'], role: ['管理者'], membershipFee: '2026/01/10 08:00', lastLogin: '2026/04/23 09:15', score: 98, memo: 'システム管理担当', paymentStatuses: ['定期支払い中', 'サービス販売決済完了'] },
    { id: '1GB829', avatar: imgAvatar, displayName: 'さとし', fullName: '明野きとし', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['招待中', 'サービス販売購入者'], role: ['会員', '公式'], membershipFee: '2026/04/01 10:30', lastLogin: '2026/04/01 10:30', score: 88, memo: 'フォローアップが必要事項', paymentStatuses: ['決済未登録'] },
    { id: '1GB836', avatar: imgAvatar, displayName: 'さくら', fullName: '小川桜', email: 'sakura.ogawa@example.com', usageStatuses: ['招待中', 'サービス販売購入者'], role: ['会員'], membershipFee: '2026/04/05 15:10', lastLogin: '2026/04/18 11:20', score: 72, memo: '招待メール送信済み', paymentStatuses: ['決済未登録'] },
    { id: '1GB829', avatar: imgAvatar, displayName: 'ゆみこ', fullName: '佐藤由美子', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['招待済', 'コミュニティ利用中', 'サービス販売購入者'], role: ['会員'], membershipFee: '2026/02/15 09:45', lastLogin: '2026/02/15 09:45', score: 70, memo: '先週ミーティングを完了', paymentStatuses: ['定期支払い中', 'サービス販売決済完了'] },
    { id: '1GB840', avatar: imgAvatar, displayName: 'かな', fullName: '加藤香奈', email: 'kana.kato@example.com', usageStatuses: ['招待済', 'コミュニティ利用中', 'サービス販売購入者'], role: ['会員'], membershipFee: '2026/03/20 10:45', lastLogin: '2026/04/20 13:00', score: 74, memo: '最近参加', paymentStatuses: ['定期支払い中', 'サービス販売決済完了'] },
    { id: '1GB829', avatar: imgAvatar, displayName: 'あかゆき', fullName: '田辺ミレヒ', email: 'samohtrai.nike.who@yahoo.co.jp', usageStatuses: ['退会予定'], role: ['会員'], membershipFee: '2026/03/25 09:00', lastLogin: '2026/03/25 09:00', score: 85, memo: '何以外に科料月間中', paymentStatuses: ['定期支払い停止中'] },
    { id: '1GB838', avatar: imgAvatar, displayName: 'えみ', fullName: '木村恵美', email: 'emi.kimura@example.com', usageStatuses: ['退会済'], role: ['会員'], membershipFee: '2026/03/01 12:30', lastLogin: '2026/04/10 15:45', score: 60, memo: '退会手続き中', paymentStatuses: ['定期支払い停止中'] },
  ],
};
