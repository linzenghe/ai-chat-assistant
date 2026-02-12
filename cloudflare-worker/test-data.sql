-- HighEQ Test Data
-- Run: wrangler d1 execute high-eq-db --remote --file=./test-data.sql
-- (or --local for local testing)

----------------------------------------------
-- Test Users
----------------------------------------------
INSERT OR IGNORE INTO users (id, name, type) VALUES ('user_test_001', '测试用户-小明', 'registered');
INSERT OR IGNORE INTO users (id, name, type) VALUES ('user_test_002', '测试用户-小红', 'registered');
INSERT OR IGNORE INTO users (id, name, type) VALUES ('guest_test_001', '访客12345', 'guest');

----------------------------------------------
-- Test Conversations
----------------------------------------------
INSERT OR IGNORE INTO conversations (id, user_id, title, scene) VALUES ('conv_test_001', 'user_test_001', '和女朋友吵架了', 'couple');
INSERT OR IGNORE INTO conversations (id, user_id, title, scene) VALUES ('conv_test_002', 'user_test_001', '向老板请假', 'work');
INSERT OR IGNORE INTO conversations (id, user_id, title, scene) VALUES ('conv_test_003', 'user_test_002', '客户要降价', 'client');
INSERT OR IGNORE INTO conversations (id, user_id, title, scene) VALUES ('conv_test_004', 'guest_test_001', '朋友约饭不想去', 'social');

----------------------------------------------
-- Test Messages
----------------------------------------------
-- Conversation 1: couple - cold war
INSERT OR IGNORE INTO messages (id, conversation_id, role, content, tones)
VALUES ('msg_test_001', 'conv_test_001', 'user', '我女朋友说我不关心她，我该怎么回？', NULL);

INSERT OR IGNORE INTO messages (id, conversation_id, role, content, tones)
VALUES ('msg_test_002', 'conv_test_001', 'assistant',
  '【温暖体贴版】宝贝，听到你这么说我心里真的很不好受。我承认最近确实忙得忽略了你的感受，这是我的问题。你对我来说很重要，我不想因为自己的疏忽让你难过。我们今晚好好聊聊好吗？我想知道怎么做才能让你感受到我的在乎。',
  '["warm"]');

INSERT OR IGNORE INTO messages (id, conversation_id, role, content, tones)
VALUES ('msg_test_003', 'conv_test_001', 'user', '她说随便，你看着办吧', NULL);

INSERT OR IGNORE INTO messages (id, conversation_id, role, content, tones)
VALUES ('msg_test_004', 'conv_test_001', 'assistant',
  '【温暖体贴版】我知道"随便"不是真的随便，是你还在生气也在等我的态度。我这就去买你爱吃的那家蛋糕，晚上我们面对面谈谈，好不好？我不想就这样冷着。

【撒娇卖萌版】别这样嘛～我知道你不是真的"随便"，你是在等我这个笨蛋主动呢对不对？那我现在就出发去接你，带你去吃上次你说好吃的那家店？求原谅.jpg',
  '["warm","cute"]');

-- Conversation 2: work - leave request
INSERT OR IGNORE INTO messages (id, conversation_id, role, content, tones)
VALUES ('msg_test_005', 'conv_test_002', 'user', '下周三想请一天假去办事，怎么跟领导说比较好？', NULL);

INSERT OR IGNORE INTO messages (id, conversation_id, role, content, tones)
VALUES ('msg_test_006', 'conv_test_002', 'assistant',
  '【正式得体版】领导好，我下周三需要请一天事假处理一些个人事务。目前手头的工作我会在周二前完成交接，不会影响项目进度。如果有紧急事项，我手机随时可以联系。请问方便审批吗？谢谢。',
  '["formal"]');

-- Conversation 3: client - price negotiation
INSERT OR IGNORE INTO messages (id, conversation_id, role, content, tones)
VALUES ('msg_test_007', 'conv_test_003', 'user', '客户说我们报价太高了，要降20%，怎么回？', NULL);

INSERT OR IGNORE INTO messages (id, conversation_id, role, content, tones)
VALUES ('msg_test_008', 'conv_test_003', 'assistant',
  '【直接干练版】感谢您的反馈。关于价格，我理解您的预算考量。我们当前的报价已综合考虑了服务质量和交付保障。如果需要调整预算，我们可以一起看看方案中哪些模块可以做精简优化，在不影响核心效果的前提下找到一个双方都满意的方案。方便的话我们约个时间详细沟通？',
  '["direct"]');

-- Conversation 4: social - decline invitation
INSERT OR IGNORE INTO messages (id, conversation_id, role, content, tones)
VALUES ('msg_test_009', 'conv_test_004', 'user', '朋友约我周末聚餐，但我真的不想去，怎么拒绝？', NULL);

INSERT OR IGNORE INTO messages (id, conversation_id, role, content, tones)
VALUES ('msg_test_010', 'conv_test_004', 'assistant',
  '【幽默风趣版】啊这周末不巧了，我跟我的沙发和被窝有个很重要的约会，它们说如果我再放鸽子就要离家出走了哈哈。下次一定！你们先吃，帮我馋着我，下次我请！

【温暖体贴版】谢谢你想到我！这周末真的有点事情走不开，挺遗憾的。下次你们有聚会一定叫上我，我提前把时间空出来！',
  '["humor","warm"]');

----------------------------------------------
-- Extra Test Cases (homepage showcase)
----------------------------------------------
INSERT OR IGNORE INTO cases (id, scene, tag, user_msg, bad_reply, ai_reply, published, sort_order)
VALUES (100, '客户沟通', '催款',
  '那个项目款什么时候能结一下？',
  '快给钱吧，都拖了很久了。',
  '王总好！上次合作的项目已经顺利交付快一个月了，团队也收到了您的好评，非常感谢。想跟您确认一下尾款的安排，方便的话这周内完成对接好吗？如果财务那边有流程需要我配合的，随时告诉我。',
  1, 3);

INSERT OR IGNORE INTO cases (id, scene, tag, user_msg, bad_reply, ai_reply, published, sort_order)
VALUES (101, '日常社交', '寒暄',
  '好久不见啊，最近怎么样？',
  '还行吧，就那样。',
  '好久不见！最近挺充实的，工作上有些新的挑战，生活中也在尝试一些新东西。你呢？看你朋友圈好像去旅行了？快给我安利安利！',
  1, 4);

INSERT OR IGNORE INTO cases (id, scene, tag, user_msg, bad_reply, ai_reply, published, sort_order)
VALUES (102, '吐槽大会', '日常吐槽',
  '为什么每次加班到很晚，第二天闹钟还是准时响？',
  '就是这样的啊没办法。',
  '闹钟：我不管你几点睡的，我只管我几点响。人类的悲欢并不相通，但闹钟和你的困意总是精准对抗。建议和闹钟谈谈，让它也体验一下996的感觉。',
  1, 5);
