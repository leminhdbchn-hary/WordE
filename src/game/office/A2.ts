import type { OfficeGroup } from './types'

// A2: trao đổi thông tin quen thuộc, lịch hẹn, email, điện thoại, đi công tác.
export const A2: OfficeGroup[] = [
  { topic: 'Xếp lịch', can: 'Sắp xếp, dời và hỏi về lịch họp', lines: [
    ['“When can we meet?” Bạn rảnh vào sáng thứ Ba.', "I'm free on Tuesday morning.", 'Tôi rảnh vào sáng thứ Ba.', 'When can we meet?', 'Tuesday. Morning only.'],
    ['Bạn muốn dời cuộc họp sang thứ Năm.', 'Can we move the meeting to Thursday?', 'Ta dời cuộc họp sang thứ Năm được không?', "Is Wednesday's meeting still OK for you?", 'Wednesday is bad. Thursday.'],
    ['Bạn muốn biết buổi họp kéo dài bao lâu.', 'How long is the meeting?', 'Cuộc họp kéo dài bao lâu?', 'The meeting starts at two.', 'Will it take forever?'],
    ['Bạn báo mình sẽ đến muộn mười phút.', "I'll be ten minutes late.", 'Tôi sẽ đến muộn mười phút.', "We're all here. Where are you?", "I'm late. Start without me."],
  ] },
  { topic: 'Email và tài liệu', can: 'Gửi, nhận và hỏi về email, tệp đính kèm', lines: [
    ['Bạn gửi hóa đơn kèm email và muốn báo cho người nhận.', "I've attached the invoice.", 'Tôi đã đính kèm hóa đơn.', 'Could you send me the invoice?', 'Invoice is there. Look.'],
    ['Bạn muốn xin địa chỉ email của khách.', 'Could I have your email address?', 'Cho tôi xin địa chỉ email của anh chị được không?', "I'd like more information about your services.", 'Give me your email.'],
    ['Bạn nhờ đồng nghiệp gửi lại một tệp.', 'Could you send the file again?', 'Bạn gửi lại tệp được không?', "Did you get the file I sent?", 'Your file is broken. Again.'],
    ['Đồng nghiệp hỏi “Did my email come through?” Bạn đã nhận được.', 'I got your email, thank you.', 'Tôi đã nhận được email của bạn, cảm ơn bạn.', 'Did my email come through?', 'Yes. Stop asking.'],
  ] },
  { topic: 'Họp trực tuyến', can: 'Xử lý tình huống thường gặp trong họp trực tuyến', lines: [
    ['Bạn muốn kiểm tra xem mọi người có nghe thấy mình không.', 'Can everyone hear me?', 'Mọi người nghe thấy tôi không?', "OK, let's start. You go first.", 'Hello? Hello? Anyone?'],
    ['Bạn nhắc đồng nghiệp bật micro.', 'Please turn on your microphone.', 'Bạn vui lòng bật micro.', '(You can see Nam talking, but there is no sound.)', "You're on mute. Again."],
    ['Bạn muốn cho cả nhóm xem màn hình của mình.', 'Let me share my screen.', 'Để tôi chia sẻ màn hình.', 'Can you show us the slides?', 'Wait. Look at my screen.'],
    ['Bạn chưa có đường dẫn vào cuộc họp.', 'Could you send me the meeting link?', 'Bạn gửi cho tôi đường dẫn vào cuộc họp được không?', "The call starts in five minutes. See you there!", "I don't have the link. Send it."],
  ] },
  { topic: 'Giao việc', can: 'Nhận việc, hỏi người phụ trách và xin thêm thời gian', lines: [
    ['Bạn nhận việc và hứa hoàn thành trước thứ Sáu.', "I'll finish it by Friday.", 'Tôi sẽ hoàn thành chậm nhất vào thứ Sáu.', 'Can you write the summary this week?', 'Friday. Maybe.'],
    ['Bạn cần biết ai phụ trách đơn hàng.', "Who's in charge of the order?", 'Ai phụ trách đơn hàng?', 'The customer is asking about the order.', 'Whose problem is this order?'],
    ['Bạn muốn xin thêm một ngày để hoàn thành.', 'Can I have one more day?', 'Cho tôi thêm một ngày được không?', 'Is the presentation ready for tomorrow?', "I need another day. That's it."],
    ['“Is the report still in progress?” Bạn đã làm xong báo cáo.', 'The report is ready.', 'Bản báo cáo đã sẵn sàng.', 'Is the report still in progress?', 'Done. Obviously.'],
  ] },
  { topic: 'Điện thoại', can: 'Nghe và gọi điện thoại công việc đơn giản', lines: [
    ['Người khách cần gặp đang bận. Bạn đề nghị ghi lời nhắn.', 'Can I take a message?', 'Tôi ghi lại lời nhắn được không?', 'Can I speak to Ms Hoa, please?', "She's busy. Call later."],
    ['Bạn muốn người gọi đánh vần họ của họ.', 'Could you spell your last name?', 'Anh chị đánh vần họ của mình được không?', 'This is John Featherstone calling.', 'Your name is too long.'],
    ['Bạn hứa gọi lại sau bữa trưa.', "I'll call you back after lunch.", 'Tôi sẽ gọi lại cho anh chị sau bữa trưa.', 'Do you have a minute to talk now?', "Not now. I'm eating."],
    ['Bạn xin nối máy tới bộ phận hỗ trợ.', 'Could you put me through to support?', 'Anh chị nối máy cho tôi tới bộ phận hỗ trợ được không?', 'Good morning, Lotus Company. How can I help?', 'Support. Now.'],
  ] },
  { topic: 'Đi công tác', can: 'Đặt phòng, hỏi thông tin chuyến đi công tác', lines: [
    ['Bạn đặt phòng khách sạn hai đêm.', "I'd like to book a room for two nights.", 'Tôi muốn đặt một phòng trong hai đêm.', 'Good afternoon, Riverside Hotel.', 'Room. Two nights.'],
    ['Bạn hỏi giờ máy bay cất cánh.', 'What time does the flight leave?', 'Chuyến bay cất cánh lúc mấy giờ?', 'Your flight to Da Nang is booked.', 'When do we fly?'],
    ['Bạn hỏi khách sạn có bữa sáng không.', 'Is breakfast included?', 'Có bao gồm bữa sáng không?', "Your room is on the fifth floor. Here's your key.", 'Breakfast is free, right?'],
    ['Bạn nhờ đồng nghiệp gửi lịch trình chuyến đi.', 'Could you send me the travel plan?', 'Bạn gửi cho tôi lịch trình chuyến đi được không?', "Everything for your trip is ready.", 'Where is my schedule?'],
  ] },
  { topic: 'Giới thiệu công ty', can: 'Mô tả ngắn công ty của mình', lines: [
    ['Bạn nói công ty làm phần mềm.', 'We make software for small businesses.', 'Chúng tôi làm phần mềm cho doanh nghiệp nhỏ.', 'What does your company do?', 'Software. Look it up.'],
    ['Bạn nói công ty có khoảng hai trăm nhân viên.', 'We have about two hundred employees.', 'Chúng tôi có khoảng hai trăm nhân viên.', 'How big is your company?', 'Big enough.'],
    ['Bạn nói trụ sở chính ở Hà Nội.', 'Our head office is in Hanoi.', 'Trụ sở chính của chúng tôi ở Hà Nội.', 'Where are you based?', 'Hanoi. Everyone knows.'],
    ['Bạn mời khách xem trang web công ty.', 'You can find more on our website.', 'Anh chị có thể xem thêm trên trang web của chúng tôi.', "I'd like to know more about your products.", 'Read the website.'],
  ] },
  { topic: 'Báo sự cố thiết bị', can: 'Mô tả sự cố máy tính, thiết bị đơn giản', lines: [
    ['Bạn báo máy tính không bật được.', "My computer won't turn on.", 'Máy tính của tôi không bật lên được.', 'IT help desk. What seems to be the problem?', 'Computer dead. Fix it.'],
    ['Bạn quên mật khẩu.', "I've forgotten my password.", 'Tôi quên mật khẩu rồi.', "Why can't you log in?", 'Password. Reset it.'],
    ['Bạn báo mạng wifi rất chậm.', 'The Wi-Fi is very slow today.', 'Hôm nay wifi rất chậm.', 'Is everything OK with your laptop?', 'Your Wi-Fi is useless.'],
    ['Bạn hỏi khi nào kỹ thuật viên đến.', 'When can someone come and look at it?', 'Khi nào có người đến xem giúp được ạ?', "OK, I'll send a technician.", 'Come now.'],
  ] },
  { topic: 'Xin nghỉ phép', can: 'Xin nghỉ phép và sắp xếp người làm thay', lines: [
    ['Bạn xin nghỉ phép thứ Sáu tuần sau.', 'Could I take next Friday off?', 'Tôi xin nghỉ thứ Sáu tuần sau được không?', 'Is there anything you want to talk about?', "I'm not working next Friday."],
    ['Bạn nói Lan sẽ làm thay bạn.', 'Lan can cover for me.', 'Lan có thể làm thay tôi.', 'Who will do your work while you are away?', 'Someone. Not me.'],
    ['Bạn hỏi còn bao nhiêu ngày phép.', 'How many days of leave do I have left?', 'Tôi còn bao nhiêu ngày phép?', 'HR here. Do you have a question?', 'Tell me my holidays.'],
    ['Quản lý đồng ý, bạn cảm ơn.', 'Thank you, I really appreciate it.', 'Cảm ơn anh chị, tôi rất trân trọng.', 'Sure, you can take Friday off.', 'Good. Finally.'],
  ] },
  { topic: 'Đặt hàng nhà cung cấp', can: 'Đặt hàng, hỏi giá và thời gian giao', lines: [
    ['Bạn muốn đặt một trăm hộp giấy.', "We'd like to order a hundred boxes of paper.", 'Chúng tôi muốn đặt một trăm hộp giấy.', 'Thank you for calling Paper Plus.', 'Send a hundred boxes.'],
    ['Bạn hỏi khi nào hàng được giao.', 'When will the order arrive?', 'Khi nào hàng được giao?', 'Your order is confirmed.', 'Where is my stuff?'],
    ['Bạn hỏi có giảm giá khi mua nhiều không.', 'Is there a discount for large orders?', 'Mua nhiều có được giảm giá không?', 'Each box costs eight dollars.', 'Too expensive. Cheaper.'],
    ['Bạn xác nhận lại địa chỉ giao hàng.', 'Please deliver it to our office on Le Loi Street.', 'Vui lòng giao tới văn phòng của chúng tôi trên phố Lê Lợi.', 'Where should we deliver it?', 'Same place. You know it.'],
  ] },
  { topic: 'Kinh nghiệm làm việc', can: 'Kể ngắn về công việc trước đây', lines: [
    ['Bạn nói đã làm ở đây ba năm.', "I've worked here for three years.", 'Tôi đã làm ở đây được ba năm.', 'How long have you been with the company?', 'Long time.'],
    ['Bạn nói trước đây bạn làm giáo viên.', 'Before this, I was a teacher.', 'Trước đây tôi là giáo viên.', 'What did you do before this job?', "Doesn't matter."],
    ['Bạn nói bạn giỏi làm việc nhóm.', "I'm good at working in a team.", 'Tôi làm việc nhóm tốt.', 'What are your strengths?', "I'm the best here."],
    ['Bạn nói bạn muốn học thêm về marketing.', "I'd like to learn more about marketing.", 'Tôi muốn học thêm về marketing.', 'What would you like to learn this year?', 'Nothing really.'],
  ] },
  { topic: 'Mời và từ chối', can: 'Mời, nhận lời và từ chối lịch sự', lines: [
    ['Bạn mời đồng nghiệp đến tiệc công ty.', 'Would you like to come to the office party?', 'Bạn có muốn đến tiệc công ty không?', 'What are you doing on Saturday evening?', 'Party Saturday. Come.'],
    ['Bạn nhận lời mời uống cà phê.', 'That sounds great. What time?', 'Nghe hay đấy. Mấy giờ vậy?', 'Do you want to get a coffee later?', 'If you pay.'],
    ['Bạn từ chối khéo vì đã có hẹn.', "I'm afraid I can't. I have another meeting.", 'Tiếc là mình không đi được. Mình có cuộc họp khác.', 'Can you join our lunch with the client?', "No, I'm busy."],
    ['Bạn đề xuất một ngày khác.', 'How about next week instead?', 'Thay vào đó tuần sau thì sao?', "Sorry, I can't make it tomorrow.", 'Your problem.'],
  ] },
  { topic: 'Mô tả sản phẩm', can: 'Mô tả đặc điểm đơn giản của sản phẩm', lines: [
    ['Bạn nói chiếc túi nhẹ và chắc.', 'This bag is light and strong.', 'Chiếc túi này nhẹ và chắc.', 'Tell me about this bag.', "It's a bag."],
    ['Bạn nói sản phẩm có ba màu.', 'It comes in three colours.', 'Sản phẩm có ba màu.', 'Do you have it in other colours?', 'Three. Choose.'],
    ['Bạn nói sản phẩm bán chạy nhất.', "It's our best-selling product.", 'Đây là sản phẩm bán chạy nhất của chúng tôi.', 'Which one is the most popular?', 'Everyone buys it.'],
    ['Bạn nói có bảo hành hai năm.', 'It has a two-year warranty.', 'Sản phẩm được bảo hành hai năm.', 'What if it breaks?', "Don't break it."],
  ] },
  { topic: 'Gọi món khi tiếp khách', can: 'Gợi ý món, gọi món khi đi ăn cùng khách', lines: [
    ['Bạn gợi ý khách thử món đặc sản.', 'I recommend the local fish soup.', 'Tôi gợi ý anh chị thử món canh cá địa phương.', "Everything looks good. What do you suggest?", 'Fish soup. Order it.'],
    ['Bạn hỏi khách có ăn kiêng gì không.', 'Is there anything you don’t eat?', 'Có món gì anh chị không ăn không?', "Let's order. I'm hungry!", 'You eat everything, right?'],
    ['Bạn xin thực đơn.', 'Could we see the menu, please?', 'Cho chúng tôi xem thực đơn được không?', 'Good evening. A table for two?', 'Menu.'],
    ['Bạn nói sẽ thanh toán cho bữa ăn.', 'This is on me.', 'Bữa này để tôi mời.', 'Shall we ask for the bill?', 'You pay next time.'],
  ] },
  { topic: 'Hỏi và đưa chỉ dẫn', can: 'Hướng dẫn từng bước một việc đơn giản', lines: [
    ['Bạn chỉ bước đầu tiên: bấm nút xanh.', 'First, press the green button.', 'Đầu tiên, bấm nút màu xanh.', 'How do I use the copy machine?', 'Press something.'],
    ['Bạn nói bước tiếp theo: chọn số bản.', 'Then choose the number of copies.', 'Sau đó chọn số bản sao.', "OK, I've pressed the green button. What next?", 'Then figure it out.'],
    ['Bạn hỏi lại người hướng dẫn để chắc chắn.', 'Sorry, do I press this one?', 'Xin lỗi, tôi bấm nút này phải không?', 'Now press the start button.', 'Which one? Show me!'],
    ['Bạn nói việc đã xong.', "That's it. You're done.", 'Vậy là xong rồi.', 'Is that all I need to do?', 'Yes. It was easy.'],
  ] },
]
