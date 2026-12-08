import type { OfficeGroup } from './types'

// B1: báo cáo tiến độ, nêu ý kiến, xử lý khiếu nại, thuyết trình đơn giản.
export const B1: OfficeGroup[] = [
  { topic: 'Tiến độ dự án', can: 'Cập nhật tiến độ và giải thích nguyên nhân chậm', lines: [
    ['Bạn cần cập nhật cho nhóm rằng thiết kế đã xong nhưng chưa kiểm thử.', "The design is ready, but testing hasn't started.", 'Thiết kế đã xong nhưng việc kiểm thử chưa bắt đầu.', 'Where are we with the new app?', "Design's done. Testing isn't my problem."],
    ['Bạn cần đồng nghiệp ước tính ngày giao bản nháp.', 'When do you expect to have a draft ready?', 'Bạn dự kiến khi nào có bản nháp?', "I've started writing the proposal.", 'So when is it finally coming?'],
    ['Bạn báo nguyên nhân chậm là thiếu số liệu.', "We're waiting for the figures before we can continue.", 'Chúng tôi đang chờ số liệu để tiếp tục.', 'Why is the report taking so long?', "Finance hasn't done their job."],
    ['Bạn hứa báo tin ngay khi có phê duyệt.', "I'll let you know as soon as we get approval.", 'Tôi sẽ báo cho bạn ngay khi có phê duyệt.', 'Has the budget been approved yet?', "Don't keep asking me."],
  ] },
  { topic: 'Tham gia họp', can: 'Làm rõ ý, mời góp ý và tóm tắt trong cuộc họp', lines: [
    ['Sếp nói “This is urgent.” Bạn muốn biết có cần xong trong hôm nay không.', 'When you say urgent, do you mean today?', 'Ý bạn nói gấp là trong hôm nay phải không?', 'This is urgent.', 'Everything is urgent with you.'],
    ['Bạn muốn mời một đồng nghiệp chưa phát biểu góp ý.', "Minh, what's your view on this?", 'Minh, bạn nghĩ sao về việc này?', "I think that's all from me. Anyone else?", 'Minh, say something.'],
    ['Cuộc họp sắp hết giờ. Bạn muốn tóm tắt các quyết định.', "Let me sum up what we've agreed on.", 'Để tôi tóm tắt những điều chúng ta đã thống nhất.', "We've only got two minutes left.", "We're out of time. Bye."],
    ['Bạn cần quay lại một ý đã nói trước đó.', 'Could we go back to your first point?', 'Ta quay lại ý đầu tiên của bạn được không?', '... and my third point is about the budget.', 'Forget that. Your first point was wrong.'],
  ] },
  { topic: 'Chăm sóc khách hàng', can: 'Tiếp nhận khiếu nại và đề xuất cách giải quyết', lines: [
    ['Khách nói “This isn’t what I ordered.” Bạn đề nghị đổi hàng miễn phí.', 'We can send you the correct item at no extra cost.', 'Chúng tôi có thể gửi đúng sản phẩm mà anh chị không tốn thêm phí.', "This isn't what I ordered.", 'Are you sure you ordered the right thing?'],
    ['Bạn cần mã đơn hàng để kiểm tra.', 'Could you give me your order number?', 'Anh chị cho tôi xin mã đơn hàng được không?', "I'm calling about my order. It hasn't arrived.", 'Order number. I need it.'],
    ['Bạn xin lỗi vì khách đã phải chờ.', "I'm sorry we kept you waiting.", 'Xin lỗi vì chúng tôi đã để anh chị phải chờ.', "I've been on hold for twenty minutes!", "It's a busy day."],
    ['Bạn muốn biết sự cố bắt đầu từ khi nào.', 'When did you first notice the problem?', 'Anh chị nhận thấy vấn đề lần đầu khi nào?', 'The machine keeps stopping.', 'What did you do to it?'],
  ] },
  { topic: 'Bàn giao', can: 'Bàn giao việc trước khi nghỉ và dặn dò', lines: [
    ['Bạn nghỉ phép và đề nghị Lan xử lý các yêu cầu mới.', "Lan, could you handle new requests while I'm away?", 'Lan, bạn xử lý các yêu cầu mới khi tôi nghỉ được không?', 'Enjoy your holiday! Is there anything I can do?', "Lan, you're doing my requests."],
    ['Bạn chỉ chỗ lưu phiên bản mới nhất.', 'The latest version is in our shared folder.', 'Phiên bản mới nhất nằm trong thư mục chung.', "Where can I find the latest version?", "Look for it. It's somewhere."],
    ['Bạn muốn biết việc nào cần làm trước.', 'Which task should I deal with first?', 'Tôi nên xử lý việc nào trước?', "Here's the list of things to do.", 'This is too much.'],
    ['Bạn dặn người nhận bàn giao gọi nếu có việc gấp.', 'Call me if anything urgent comes up.', 'Hãy gọi cho tôi nếu có việc gấp.', 'What if something goes wrong while you are away?', "Don't call me. I'm on holiday."],
  ] },
  { topic: 'Phản hồi bản nháp', can: 'Khen, góp ý và hỏi hạn nhận xét cho bản nháp', lines: [
    ['Bạn khen phần mở đầu của báo cáo dễ hiểu.', 'The introduction is clear and easy to follow.', 'Phần mở đầu rõ ràng và dễ theo dõi.', 'What do you think of the introduction?', "It's fine, I suppose."],
    ['Bạn đề nghị thêm một ví dụ vào phần kết.', 'Could you add an example to the last section?', 'Bạn thêm một ví dụ vào phần cuối được không?', 'Is there anything I should change?', 'The ending is weak.'],
    ['Bạn muốn biết nên gửi nhận xét trước khi nào.', 'When do you need my comments by?', 'Bạn cần nhận xét của tôi chậm nhất khi nào?', "I've sent you the draft for review.", "I'll look at it when I can."],
    ['Bạn báo đã sửa theo góp ý của đồng nghiệp.', "I've updated the draft based on your feedback.", 'Tôi đã chỉnh bản nháp theo góp ý của bạn.', 'Did you have time to look at my comments?', 'I changed it. Happy now?'],
  ] },
  { topic: 'Mở đầu thuyết trình', can: 'Mở đầu, chuyển ý và kết thúc một bài thuyết trình ngắn', lines: [
    ['Bạn chào và giới thiệu chủ đề bài nói.', "Good morning, everyone. Today I'm going to talk about our new product.", 'Chào buổi sáng mọi người. Hôm nay tôi sẽ nói về sản phẩm mới của chúng ta.', "Over to you. You've got fifteen minutes.", 'OK. Product. Listen.'],
    ['Bạn chuyển sang phần tiếp theo.', "Now let's move on to the costs.", 'Bây giờ ta chuyển sang phần chi phí.', "So that's the design. What's next?", 'Next. Costs. Boring part.'],
    ['Bạn mời khán giả đặt câu hỏi.', 'Does anyone have any questions?', 'Có ai có câu hỏi nào không?', '... and that brings me to the end.', 'No questions, right?'],
    ['Bạn đề nghị trả lời câu hỏi vào cuối buổi.', "Could we leave questions until the end?", 'Ta để câu hỏi tới cuối buổi được không?', 'Sorry, can I ask something quickly?', "Don't interrupt me."],
  ] },
  { topic: 'Nêu ý kiến', can: 'Đưa ra, đồng ý và không đồng ý với ý kiến', lines: [
    ['Bạn đưa ra ý kiến rằng nên thuê thêm người.', 'In my opinion, we should hire more staff.', 'Theo tôi, chúng ta nên tuyển thêm người.', 'How can we finish all these orders on time?', 'Obviously we need more people.'],
    ['Bạn đồng ý hoàn toàn với đồng nghiệp.', "I completely agree with you.", 'Tôi hoàn toàn đồng ý với bạn.', 'I think we should start earlier in the day.', 'Yes, finally a good idea.'],
    ['Bạn không đồng ý nhưng nói nhẹ nhàng.', "I see your point, but I'm not sure it will work.", 'Tôi hiểu ý bạn, nhưng tôi không chắc nó hiệu quả.', 'Let’s cut the training budget to save money.', "That's a terrible idea."],
    ['Bạn hỏi ý kiến người khác về đề xuất.', 'What do you think about this idea?', 'Bạn nghĩ sao về ý tưởng này?', "I've finished explaining my plan.", 'You agree, right?'],
  ] },
  { topic: 'Phỏng vấn xin việc', can: 'Trả lời câu hỏi phỏng vấn thường gặp', lines: [
    ['Bạn nói vì sao muốn làm ở công ty.', "I'd like to work here because I admire your products.", 'Tôi muốn làm ở đây vì tôi rất thích sản phẩm của công ty.', 'Why do you want to work for us?', 'The salary is good.'],
    ['Bạn kể điểm mạnh của mình.', "I'm organised and I learn quickly.", 'Tôi làm việc có tổ chức và học nhanh.', 'What are your main strengths?', "I'm good at everything."],
    ['Bạn nói về một điểm cần cải thiện.', "I'm working on my public speaking skills.", 'Tôi đang cải thiện kỹ năng nói trước đám đông.', 'Is there anything you find difficult?', 'I have no weaknesses.'],
    ['Cuối buổi, bạn hỏi về bước tiếp theo.', 'What are the next steps in the process?', 'Các bước tiếp theo trong quy trình là gì?', 'Do you have any questions for us?', 'When do I start?'],
  ] },
  { topic: 'Trả lời email khiếu nại', can: 'Viết câu trả lời lịch sự cho email khiếu nại', lines: [
    ['Bạn cảm ơn khách đã báo vấn đề.', 'Thank you for bringing this to our attention.', 'Cảm ơn anh chị đã báo cho chúng tôi biết vấn đề này.', 'I am writing to complain about the late delivery.', 'We got your complaint.'],
    ['Bạn xin lỗi vì sự bất tiện.', 'We apologise for any inconvenience this has caused.', 'Chúng tôi xin lỗi vì sự bất tiện này.', 'The delay has caused serious problems for my team.', "Delays happen. It's normal."],
    ['Bạn nói đang tìm hiểu nguyên nhân.', "We're looking into the cause of the delay.", 'Chúng tôi đang tìm hiểu nguyên nhân chậm trễ.', 'Can you explain why this happened?', "We don't know yet."],
    ['Bạn đề nghị hoàn tiền phí giao hàng.', "We'd like to refund the delivery charge.", 'Chúng tôi xin hoàn lại phí giao hàng.', 'I expect some kind of compensation.', 'Fine, we will refund you.'],
  ] },
  { topic: 'So sánh nhà cung cấp', can: 'So sánh hai lựa chọn và nêu lý do chọn', lines: [
    ['Bạn nói nhà cung cấp A rẻ hơn.', 'Supplier A is cheaper than supplier B.', 'Nhà cung cấp A rẻ hơn nhà cung cấp B.', 'Which supplier offers the better price?', 'B is a rip-off.'],
    ['Bạn nói B giao hàng nhanh hơn.', 'Supplier B delivers faster.', 'Nhà cung cấp B giao hàng nhanh hơn.', 'What about delivery times?', 'A is way too slow.'],
    ['Bạn đề xuất chọn B vì chất lượng.', 'I suggest we choose B because the quality is better.', 'Tôi đề xuất chọn B vì chất lượng tốt hơn.', 'So, which one do you recommend?', 'B, obviously.'],
    ['Bạn muốn xem thêm báo giá trước khi quyết định.', "Let's get one more quote before we decide.", 'Ta lấy thêm một báo giá nữa rồi hãy quyết định.', 'Can we sign the contract today?', 'Not today. Wait.'],
  ] },
  { topic: 'Xin lỗi và giải thích', can: 'Xin lỗi về lỗi của mình và nói cách khắc phục', lines: [
    ['Bạn xin lỗi vì gửi nhầm tệp.', "Sorry, I sent you the wrong file. Here's the right one.", 'Xin lỗi, tôi gửi nhầm tệp. Đây là tệp đúng.', 'This file is from last year.', 'Oops. Whatever.'],
    ['Bạn giải thích vì đến muộn: tắc đường.', "I'm sorry I'm late. The traffic was terrible.", 'Xin lỗi tôi đến muộn. Đường tắc quá.', 'You missed the first part of the meeting.', 'Traffic. Not my fault.'],
    ['Bạn hứa lần sau sẽ kiểm tra kỹ hơn.', "I'll double-check next time.", 'Lần sau tôi sẽ kiểm tra kỹ hơn.', 'There were three mistakes in the price list.', 'Nobody is perfect.'],
    ['Bạn nhận lời xin lỗi của đồng nghiệp.', "Don't worry about it. It happens.", 'Đừng lo, chuyện này vẫn xảy ra mà.', "I'm really sorry I forgot to call you back.", 'You always forget.'],
  ] },
  { topic: 'Hướng dẫn quy trình', can: 'Giải thích một quy trình theo thứ tự', lines: [
    ['Bạn nói bước đầu là điền mẫu đơn.', 'First, you need to fill in this form.', 'Đầu tiên, bạn cần điền mẫu đơn này.', 'How do I claim my travel expenses?', 'Fill in the form. Easy.'],
    ['Bạn nói sau đó gửi cho quản lý ký.', 'After that, send it to your manager for approval.', 'Sau đó, gửi cho quản lý duyệt.', "OK, I've filled it in. What now?", 'Then manager. Then wait.'],
    ['Bạn nói thời gian xử lý khoảng một tuần.', 'It usually takes about a week.', 'Thường mất khoảng một tuần.', 'How long does it take to get the money?', 'As long as it takes.'],
    ['Bạn nhắc phải giữ lại hóa đơn.', "Make sure you keep all your receipts.", 'Nhớ giữ lại tất cả hóa đơn nhé.', "Is there anything else I should know?", 'Read the rules.'],
  ] },
  { topic: 'Giao lưu tại hội thảo', can: 'Bắt chuyện, giới thiệu bản thân và giữ liên lạc', lines: [
    ['Bạn bắt chuyện với người ngồi cạnh.', 'Hi, is this your first time at this conference?', 'Chào bạn, đây là lần đầu bạn tham dự hội thảo này à?', '(A person next to you smiles at you.)', 'Boring conference, huh?'],
    ['Bạn hỏi người đó làm ở công ty nào.', 'Which company are you with?', 'Bạn làm cho công ty nào?', "Hi, I'm Sarah. Nice to meet you.", 'Who do you work for?'],
    ['Bạn nói bài phát biểu vừa rồi rất thú vị.', 'That last talk was really interesting.', 'Bài nói vừa rồi thật sự rất thú vị.', 'So, what did you think of the presentation?', 'It was too long.'],
    ['Bạn đưa danh thiếp và hẹn giữ liên lạc.', "Here's my card. Let's stay in touch.", 'Đây là danh thiếp của tôi. Giữ liên lạc nhé.', 'It was great talking to you.', 'Take my card.'],
  ] },
  { topic: 'Làm việc từ xa', can: 'Trao đổi về lịch làm việc từ xa và công cụ online', lines: [
    ['Bạn báo hôm nay làm việc ở nhà.', "I'm working from home today.", 'Hôm nay tôi làm việc ở nhà.', "Are you coming into the office today?", "I'm not coming in."],
    ['Bạn nói có thể liên lạc qua chat.', 'You can reach me on chat all day.', 'Bạn có thể liên lạc với tôi qua chat cả ngày.', "How can I contact you if I need something?", "Message me if you must."],
    ['Bạn báo mạng nhà bị chậm, xin tắt camera.', 'My connection is slow. Is it OK if I turn off my camera?', 'Mạng của tôi chậm. Tôi tắt camera được không?', 'Your video keeps freezing.', 'Camera off. Internet bad.'],
    ['Bạn đề nghị dùng tài liệu chung để làm cùng.', "Let's work on the same document online.", 'Ta cùng làm trên một tài liệu online nhé.', "How can we both edit the plan at the same time?", 'Just use the online doc.'],
  ] },
  { topic: 'Đề xuất ý tưởng', can: 'Đề xuất ý tưởng và nêu lợi ích', lines: [
    ['Bạn đề xuất tổ chức họp ngắn mỗi sáng.', 'How about a short meeting every morning?', 'Hay là ta họp ngắn mỗi sáng?', "The team doesn't know what others are doing.", 'We need daily meetings. Period.'],
    ['Bạn nêu lợi ích: tiết kiệm thời gian.', 'This would save us a lot of time.', 'Việc này sẽ giúp chúng ta tiết kiệm nhiều thời gian.', "Why should we change the system?", "Because the old one is stupid."],
    ['Bạn đề nghị thử trong một tháng.', 'Why don’t we try it for a month?', 'Sao ta không thử trong một tháng?', "I'm not sure it will work.", 'Just try it.'],
    ['Bạn cảm ơn mọi người đã lắng nghe ý tưởng.', 'Thanks for listening. I’m open to any suggestions.', 'Cảm ơn mọi người đã lắng nghe. Tôi sẵn sàng nghe mọi góp ý.', "OK, we've heard your idea.", "That's my idea. Done."],
  ] },
]
