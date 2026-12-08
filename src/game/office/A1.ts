import type { OfficeGroup } from './types'

// A1: câu ngắn, quen thuộc, dùng trong tình huống rất cụ thể ở nơi làm việc.
// Mỗi dòng: [tình huống (vi), câu đúng (en), nghĩa (vi), người kia nói trước (en), cách nói cộc lốc/kém lịch sự (en)]
export const A1: OfficeGroup[] = [
  { topic: 'Ngày đầu đi làm', can: 'Tự giới thiệu và hỏi tên đồng nghiệp', lines: [
    ['Bạn gặp Linh lần đầu. Bạn giới thiệu tên mình thế nào?', "Hi, I'm Mai. Nice to meet you.", 'Chào bạn, mình là Mai. Rất vui được gặp bạn.', "Hi, I'm Linh. I'm new here.", 'Mai.'],
    ['Bạn muốn biết tên đồng nghiệp mới.', "What's your name?", 'Bạn tên là gì?', "Hello! I'm your new teammate.", 'Name?'],
    ['Khách hỏi “What team are you on?” Bạn làm ở phòng kinh doanh.', 'I work in sales.', 'Tôi làm ở phòng kinh doanh.', 'What team are you on?', 'Sales. Why?'],
    ['Bạn giới thiệu An với khách. An là quản lý của bạn.', 'This is An, my manager.', 'Đây là An, quản lý của tôi.', 'Who is your manager?', 'Him. An.'],
  ] },
  { topic: 'Trong văn phòng', can: 'Hỏi và nói vị trí đồ vật, phòng ốc', lines: [
    ['Bạn cần tìm phòng họp.', "Where's the meeting room?", 'Phòng họp ở đâu?', 'Can I help you find something?', 'Meeting room. Where?'],
    ['Đồng nghiệp đang tìm máy in. Nó ở cạnh cửa.', 'The printer is next to the door.', 'Máy in ở cạnh cửa.', "I can't find the printer.", 'Look. Door.'],
    ['Bạn muốn hỏi chiếc ghế này còn trống không.', 'Is this seat free?', 'Chỗ này còn trống không?', "Hi, I'm just finishing my coffee.", 'I sit here.'],
    ['Khách đến quầy lễ tân. Bạn mời họ ngồi.', 'Please take a seat.', 'Mời anh chị ngồi.', "Hello, I'm here for an interview.", 'Sit.'],
  ] },
  { topic: 'Giờ làm việc', can: 'Nói và hỏi giờ giấc trong ngày làm việc', lines: [
    ['Bạn muốn biết cuộc họp bắt đầu lúc mấy giờ.', 'What time is the meeting?', 'Cuộc họp lúc mấy giờ?', "Don't forget the meeting today.", 'Meeting. Time?'],
    ['Đồng nghiệp hỏi “When do you have lunch?” Bạn ăn lúc mười hai giờ.', 'I have lunch at twelve.', 'Tôi ăn trưa lúc mười hai giờ.', 'When do you have lunch?', 'Twelve. Always.'],
    ['Bạn báo mình bắt đầu làm việc lúc chín giờ.', 'I start work at nine.', 'Tôi bắt đầu làm việc lúc chín giờ.', 'What time do you start work?', 'Nine. Not before.'],
    ['Bạn chào đồng nghiệp trước khi về tối thứ Sáu.', 'Have a nice weekend!', 'Chúc bạn cuối tuần vui vẻ!', "OK, I'm going home now. Bye!", 'Finally, bye.'],
  ] },
  { topic: 'Nhờ giúp đỡ', can: 'Nhờ giúp, cảm ơn và đáp lại lời cảm ơn', lines: [
    ['Bạn muốn mượn một chiếc bút.', 'Can I borrow a pen?', 'Tôi mượn một chiếc bút được không?', 'Do you need anything?', 'Give me a pen.'],
    ['Bạn nghe chưa rõ tên khách và muốn họ nhắc lại.', 'Can you say that again, please?', 'Anh chị nói lại được không ạ?', 'My name is Bartholomew Smith.', 'What?'],
    ['Đồng nghiệp nói “Here’s your box.” Bạn cảm ơn họ đã mang hộ.', 'Thanks for your help.', 'Cảm ơn bạn đã giúp.', "Here's your box.", 'Put it there.'],
    ['Đồng nghiệp cảm ơn bạn. Bạn đáp lại thế nào?', "You're welcome.", 'Không có gì.', 'Thank you so much for the coffee!', 'Yeah, yeah.'],
  ] },
  { topic: 'Đón khách', can: 'Chào đón khách và mời đồ uống', lines: [
    ['Bạn muốn mời khách uống nước.', 'Would you like some water?', 'Anh chị có muốn uống nước không?', "It's very hot outside today.", 'Water?'],
    ['Bạn muốn hỏi khách đến gặp ai.', 'Who are you here to see?', 'Anh chị đến gặp ai?', 'Good morning. I have an appointment.', 'Who do you want?'],
    ['Bạn nhờ khách chờ ở đây.', 'Please wait here.', 'Anh chị vui lòng đợi ở đây.', "I'm here to see Mr Nam.", 'Stay there.'],
    ['Bạn dẫn khách tới bàn của Mai.', "Mai's desk is this way.", 'Bàn của Mai ở lối này.', "Where can I find Mai's desk?", 'Over there somewhere.'],
  ] },
  { topic: 'Số điện thoại và email', can: 'Hỏi và đọc số điện thoại, địa chỉ email', lines: [
    ['Bạn muốn xin số điện thoại của đồng nghiệp.', "What's your phone number?", 'Số điện thoại của bạn là gì?', "Let's keep in touch.", 'Number. Now.'],
    ['Bạn đọc số của mình cho đồng nghiệp.', "It's oh nine one, two three four, five six seven.", 'Số của tôi là 091 234 567.', 'Can I have your number, please?', 'Find it yourself.'],
    ['Bạn muốn biết email của khách.', "What's your email address?", 'Địa chỉ email của anh chị là gì?', "I'd like to get the price list.", 'Email?'],
    ['Bạn chưa nghe rõ số và muốn họ đọc chậm lại.', 'Can you speak more slowly, please?', 'Anh chị nói chậm hơn được không ạ?', 'My number is oh nine eight seven six five four three two one.', 'Too fast!'],
  ] },
  { topic: 'Ăn trưa cùng đồng nghiệp', can: 'Rủ đi ăn, gọi món và trả lời lời mời đơn giản', lines: [
    ['Bạn rủ đồng nghiệp đi ăn trưa.', 'Do you want to have lunch with me?', 'Bạn có muốn ăn trưa với mình không?', "I'm hungry. It's almost twelve.", 'Lunch. Come.'],
    ['Đồng nghiệp rủ đi ăn, bạn đồng ý.', "Yes, I'd love to.", 'Có, mình rất muốn.', 'Do you want to join us for lunch?', 'OK, whatever.'],
    ['Bạn muốn gọi một bát phở.', "I'd like a bowl of pho, please.", 'Cho tôi một bát phở.', 'What would you like?', 'Pho.'],
    ['Bạn đã ăn rồi nên từ chối lời mời.', "Sorry, I've already eaten. Thanks!", 'Xin lỗi, mình ăn rồi. Cảm ơn nhé!', 'Come and have lunch with us!', 'No.'],
  ] },
  { topic: 'Ngày và giờ hẹn', can: 'Nói thứ, ngày và giờ của một cuộc hẹn', lines: [
    ['Bạn muốn biết hôm nay là thứ mấy.', 'What day is it today?', 'Hôm nay là thứ mấy?', 'The report is due tomorrow.', 'Day?'],
    ['Bạn hẹn gặp vào thứ Hai.', "Let's meet on Monday.", 'Hẹn gặp vào thứ Hai nhé.', 'When can we meet?', 'Monday. Be there.'],
    ['Bạn hỏi lại giờ hẹn với khách.', 'Is it at ten o’clock?', 'Có phải lúc mười giờ không ạ?', "Our appointment is tomorrow morning.", 'What time, again?'],
    ['Bạn cảm ơn và xác nhận lịch hẹn.', 'OK, see you on Friday.', 'Được, hẹn gặp bạn thứ Sáu.', "So we meet on Friday at two.", 'Fine.'],
  ] },
  { topic: 'Phòng ban và công việc', can: 'Nói mình làm gì, ở bộ phận nào', lines: [
    ['Bạn nói mình là kế toán.', "I'm an accountant.", 'Tôi là kế toán.', 'What do you do here?', 'Numbers.'],
    ['Bạn hỏi đồng nghiệp làm ở phòng nào.', 'Which department are you in?', 'Bạn làm ở phòng nào?', "I'm new. I started on Monday.", 'Department?'],
    ['Bạn nói văn phòng của mình ở tầng ba.', 'My office is on the third floor.', 'Văn phòng của tôi ở tầng ba.', 'Where is your office?', 'Upstairs.'],
    ['Bạn nói bạn thích công việc của mình.', 'I really like my job.', 'Tôi rất thích công việc của mình.', 'Do you like working here?', "It's OK, I guess."],
  ] },
  { topic: 'Hỏi đường trong tòa nhà', can: 'Hỏi và chỉ đường đơn giản trong tòa nhà', lines: [
    ['Bạn hỏi nhà vệ sinh ở đâu.', 'Excuse me, where is the restroom?', 'Xin lỗi, nhà vệ sinh ở đâu ạ?', 'Hi, can I help you?', 'Toilet?'],
    ['Bạn chỉ thang máy ở bên trái.', 'The lift is on your left.', 'Thang máy ở bên trái bạn.', 'How do I get to the fifth floor?', 'Left. Obviously.'],
    ['Bạn bảo khách đi thẳng.', 'Go straight ahead, please.', 'Anh chị đi thẳng ạ.', 'Where is the canteen?', 'Just walk.'],
    ['Bạn đề nghị đưa khách tới đó.', 'Let me take you there.', 'Để tôi đưa anh chị tới đó.', "Sorry, I still can't find room 204.", 'Not my job.'],
  ] },
  { topic: 'Xin phép', can: 'Xin phép làm một việc đơn giản', lines: [
    ['Bạn xin phép mở cửa sổ.', 'Can I open the window?', 'Tôi mở cửa sổ được không?', "It's really warm in here.", "I'm opening the window."],
    ['Bạn xin phép về sớm hôm nay.', 'Can I leave early today?', 'Hôm nay tôi về sớm được không?', 'Do you need something?', "I'm leaving early."],
    ['Bạn xin phép dùng máy tính của đồng nghiệp.', 'Can I use your computer for a minute?', 'Tôi dùng máy tính của bạn một chút được không?', "My computer isn't working.", 'Move, I need that.'],
    ['Bạn xin phép vào phòng.', 'May I come in?', 'Tôi vào được không ạ?', '(Someone knocks.) Yes?', "I'm coming in."],
  ] },
  { topic: 'Ốm và xin nghỉ', can: 'Báo ốm và xin nghỉ một ngày', lines: [
    ['Bạn báo mình bị ốm.', "I'm sorry, I'm sick today.", 'Xin lỗi, hôm nay tôi bị ốm.', 'Hello? Are you coming to work today?', 'Not coming.'],
    ['Bạn nói mình bị đau đầu.', 'I have a headache.', 'Tôi bị đau đầu.', "You don't look well. What's wrong?", 'Leave me alone.'],
    ['Bạn hỏi thăm đồng nghiệp bị ốm.', 'Are you feeling better?', 'Bạn thấy đỡ hơn chưa?', "I'm back. I was ill yesterday.", 'You were away again.'],
    ['Bạn chúc đồng nghiệp mau khỏe.', 'Get well soon!', 'Chúc bạn mau khỏe!', "I'm going home. I feel terrible.", "Don't give it to me."],
  ] },
  { topic: 'Giá cả đơn giản', can: 'Hỏi giá và nói giá', lines: [
    ['Bạn hỏi giá cái bút này.', 'How much is this pen?', 'Cái bút này bao nhiêu tiền?', 'We sell pens and notebooks.', 'Price?'],
    ['Bạn nói giá là năm đô la.', "It's five dollars.", 'Nó giá năm đô la.', 'How much is this notebook?', 'Five. Pay.'],
    ['Bạn hỏi có thể trả bằng thẻ không.', 'Can I pay by card?', 'Tôi trả bằng thẻ được không?', "That's twenty dollars, please.", 'Card. Take it.'],
    ['Bạn muốn mua hai cái.', "I'd like two, please.", 'Cho tôi hai cái.', 'How many would you like?', 'Two.'],
  ] },
  { topic: 'Chào và tạm biệt', can: 'Chào hỏi và chào tạm biệt lịch sự', lines: [
    ['Buổi sáng bạn chào đồng nghiệp.', 'Good morning! How are you?', 'Chào buổi sáng! Bạn khỏe không?', 'Good morning!', 'Morning.'],
    ['Đồng nghiệp hỏi thăm, bạn trả lời mình khỏe.', "I'm fine, thanks. And you?", 'Mình khỏe, cảm ơn. Còn bạn?', 'How are you today?', 'Fine.'],
    ['Bạn chào tạm biệt khách.', 'Goodbye. Have a nice day!', 'Tạm biệt. Chúc anh chị một ngày tốt lành!', 'Thank you for your time today.', 'OK, bye.'],
    ['Bạn hẹn gặp lại đồng nghiệp ngày mai.', 'See you tomorrow!', 'Hẹn gặp bạn ngày mai!', "I'm finished for today.", 'Go, then.'],
  ] },
  { topic: 'Đồ dùng văn phòng', can: 'Gọi tên và xin đồ dùng văn phòng', lines: [
    ['Bạn cần thêm giấy cho máy in.', 'We need more paper for the printer.', 'Chúng ta cần thêm giấy cho máy in.', "The printer isn't working.", 'No paper. Fix it.'],
    ['Bạn hỏi kéo ở đâu.', 'Where are the scissors?', 'Cái kéo ở đâu?', 'I need to cut this paper.', 'Scissors!'],
    ['Bạn đưa đồng nghiệp tập tài liệu.', 'Here is the folder.', 'Tập tài liệu đây.', 'Can you give me the blue folder?', 'Take it.'],
    ['Bạn hỏi mượn bộ sạc điện thoại.', 'Do you have a phone charger?', 'Bạn có sạc điện thoại không?', "Oh no, my phone is dead.", 'Charger. Now.'],
  ] },
]
