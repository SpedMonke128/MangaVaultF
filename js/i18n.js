/* Site language (version 1.36).
   Each row is: English|Spanish|French|Portuguese|Japanese|Korean|Chinese.
   {0}, {1} stand for any text and {#0} for a number; they are carried over and translated on their own.
   The interface text and tag names are translated. Series summaries, update source notes and the sample
   reader pages stay in English. The translations were written by Claude, not by a native-speaker translator,
   so some wording may read oddly. */
const I18N = (() => {
const RAW = `
{#0} title(s) hidden by your|{0} título(s) oculto(s) por tus|{0} titre(s) masqué(s) par vos|{0} título(s) oculto(s) por suas|{0}件の作品がこちらにより非表示：|{0}개 작품이 다음 설정으로 숨겨짐:|有 {0} 部作品被你的以下设置隐藏：
({#0} hidden by|({0} ocultos por|({0} masqués par|({0} ocultos por|（{0}件を非表示：|({0}개 숨김:|（{0} 部被隐藏：
{#0}h ago|hace {0} h|il y a {0} h|há {0} h|{0}時間前|{0}시간 전|{0}小时前
Every option will be switched back On.|Todas las opciones volverán a activarse.|Toutes les options seront réactivées.|Todas as opções voltarão a ser ativadas.|すべての項目がオンに戻ります。|모든 옵션이 다시 켜집니다.|所有选项都会恢复为开启。
Sample time|Hora de muestra|Heure d’exemple|Hora de exemplo|サンプルの時刻|샘플 시간|示例时间
Removed title|Título eliminado|Titre supprimé|Título removido|削除された作品|삭제된 작품|已移除的作品
Alerts|Alertas|Alertes|Alertas|通知|알림|提醒
Search|Buscar|Rechercher|Buscar|検索|검색|搜索
Collection|Colección|Collection|Coleção|コレクション|컬렉션|收藏
Preferences|Preferencias|Préférences|Preferências|環境設定|환경설정|偏好设置
Profile Settings|Ajustes del perfil|Paramètres du profil|Configurações do perfil|プロフィール設定|프로필 설정|个人资料设置
Notifications|Notificaciones|Notifications|Notificações|お知らせ|알림|通知
Log in|Iniciar sesión|Se connecter|Entrar|ログイン|로그인|登录
Sign In|Iniciar sesión|Se connecter|Entrar|ログイン|로그인|登录
Sign in|Iniciar sesión|Se connecter|Entrar|ログイン|로그인|登录
Log Out|Cerrar sesión|Se déconnecter|Sair|ログアウト|로그아웃|退出登录
Create Account|Crear cuenta|Créer un compte|Criar conta|アカウント作成|계정 만들기|创建账户
Create account|Crear cuenta|Créer un compte|Criar conta|アカウント作成|계정 만들기|创建账户
Create an account|Crear una cuenta|Créer un compte|Criar uma conta|アカウントを作成|계정 만들기|创建账户
Create your account|Crea tu cuenta|Créez votre compte|Crie sua conta|アカウントを作成しましょう|계정을 만드세요|创建你的账户
Already have an account?|¿Ya tienes una cuenta?|Vous avez déjà un compte ?|Já tem uma conta?|すでにアカウントをお持ちですか？|이미 계정이 있나요?|已有账户？
New here?|¿Eres nuevo?|Nouveau ici ?|Novo por aqui?|初めてですか？|처음이신가요?|第一次来？
Welcome Back|Bienvenido de nuevo|Bon retour|Bem-vindo de volta|おかえりなさい|다시 오신 것을 환영합니다|欢迎回来
Welcome back, {0}|Bienvenido de nuevo, {0}|Bon retour, {0}|Bem-vindo de volta, {0}|おかえりなさい、{0}さん|다시 오신 것을 환영합니다, {0}님|欢迎回来，{0}
Signed in as {0}|Sesión iniciada como {0}|Connecté en tant que {0}|Conectado como {0}|{0}としてログイン中|{0}(으)로 로그인됨|已登录为 {0}
Sign in to sync your library and progress|Inicia sesión para sincronizar tu biblioteca y tu progreso|Connectez-vous pour synchroniser votre bibliothèque et votre progression|Entre para sincronizar sua biblioteca e seu progresso|ログインするとライブラリと進行状況が同期されます|로그인하여 라이브러리와 진행 상황을 동기화하세요|登录以同步你的书库和进度
Sign up to follow series and save progress|Regístrate para seguir series y guardar tu progreso|Inscrivez-vous pour suivre des séries et enregistrer votre progression|Cadastre-se para seguir séries e salvar seu progresso|登録するとシリーズをフォローして進行状況を保存できます|가입하여 시리즈를 팔로우하고 진행 상황을 저장하세요|注册以关注作品并保存进度
Use demo account|Usar cuenta de demostración|Utiliser le compte de démonstration|Usar conta de demonstração|デモアカウントを使う|데모 계정 사용|使用演示账户
Use the demo account to try the admin tools.|Usa la cuenta de demostración para probar las herramientas de administración.|Utilisez le compte de démonstration pour essayer les outils d’administration.|Use a conta de demonstração para testar as ferramentas de administração.|デモアカウントで管理ツールを試せます。|데모 계정으로 관리자 도구를 사용해 보세요.|使用演示账户试用管理工具。
Username|Nombre de usuario|Nom d’utilisateur|Nome de usuário|ユーザー名|사용자 이름|用户名
Email|Correo electrónico|E-mail|E-mail|メール|이메일|电子邮件
Email or username|Correo o nombre de usuario|E-mail ou nom d’utilisateur|E-mail ou nome de usuário|メールまたはユーザー名|이메일 또는 사용자 이름|邮箱或用户名
Password|Contraseña|Mot de passe|Senha|パスワード|비밀번호|密码
Confirm Password|Confirmar contraseña|Confirmer le mot de passe|Confirmar senha|パスワード（確認）|비밀번호 확인|确认密码
Re-enter Password|Repite la contraseña|Saisissez à nouveau le mot de passe|Digite a senha novamente|パスワードを再入力|비밀번호 다시 입력|再次输入密码
New Password|Nueva contraseña|Nouveau mot de passe|Nova senha|新しいパスワード|새 비밀번호|新密码
Change Password|Cambiar contraseña|Changer le mot de passe|Alterar senha|パスワードを変更|비밀번호 변경|修改密码
At least 6 characters|Al menos 6 caracteres|Au moins 6 caractères|Pelo menos 6 caracteres|6文字以上|6자 이상|至少6个字符
Your password|Tu contraseña|Votre mot de passe|Sua senha|パスワード|비밀번호|你的密码
Leave blank to keep current|Déjalo en blanco para conservar la actual|Laissez vide pour conserver l’actuel|Deixe em branco para manter a atual|変更しない場合は空欄|현재 값을 유지하려면 비워 두세요|留空则保持不变
I’m not a robot|No soy un robot|Je ne suis pas un robot|Não sou um robô|私はロボットではありません|저는 로봇이 아닙니다|我不是机器人
Demo captcha that everyone loves|Captcha de demostración que a todos les encanta|Captcha de démonstration que tout le monde adore|Captcha de demonstração que todo mundo adora|みんなが大好きなデモ用CAPTCHA|모두가 좋아하는 데모 캡차|大家都喜欢的演示验证码
Edit Profile|Editar perfil|Modifier le profil|Editar perfil|プロフィールを編集|프로필 편집|编辑资料
Save Changes|Guardar cambios|Enregistrer les modifications|Salvar alterações|変更を保存|변경 사항 저장|保存更改
About me|Sobre mí|À propos de moi|Sobre mim|自己紹介|소개|关于我
Favorite genres|Géneros favoritos|Genres favoris|Gêneros favoritos|好きなジャンル|좋아하는 장르|喜欢的类型
(pick up to 5)|(elige hasta 5)|(jusqu’à 5)|(escolha até 5)|（最大5つ）|(최대 5개)|（最多选5个）
(up to 160 characters)|(hasta 160 caracteres)|(160 caractères maximum)|(até 160 caracteres)|（160文字まで）|(최대 160자)|（最多160个字符）
What do you like to read?|¿Qué te gusta leer?|Qu’aimez-vous lire ?|O que você gosta de ler?|どんなものを読むのが好きですか？|어떤 작품을 즐겨 읽나요?|你喜欢读什么？
Member since|Miembro desde|Membre depuis|Membro desde|登録日|가입일|注册时间
Last active|Última actividad|Dernière activité|Última atividade|最終アクティブ|마지막 활동|最近活跃
Your reading stats|Tus estadísticas de lectura|Vos statistiques de lecture|Suas estatísticas de leitura|読書の統計|읽기 통계|你的阅读统计
Reading history|Historial de lectura|Historique de lecture|Histórico de leitura|閲覧履歴|읽기 기록|阅读历史
Chapters read|Capítulos leídos|Chapitres lus|Capítulos lidos|読んだ章|읽은 챕터|已读章节
Series saved|Series guardadas|Séries enregistrées|Séries salvas|保存したシリーズ|저장한 시리즈|已收藏作品
{#0} series saved|{0} series guardadas|{0} séries enregistrées|{0} séries salvas|{0}シリーズ保存済み|{0}개 시리즈 저장됨|已收藏 {0} 部作品
Chapters you open will show up here.|Los capítulos que abras aparecerán aquí.|Les chapitres que vous ouvrez apparaîtront ici.|Os capítulos que você abrir aparecerão aqui.|開いた章がここに表示されます。|열어 본 챕터가 여기에 표시됩니다.|你打开过的章节会显示在这里。
Chapters|Capítulos|Chapitres|Capítulos|章|챕터|章节
Chapter|Capítulo|Chapitre|Capítulo|章|챕터|章节
Chapter {#0}|Capítulo {0}|Chapitre {0}|Capítulo {0}|第{0}話|{0}화|第{0}话
Ch. {#0}|Cap. {0}|Chap. {0}|Cap. {0}|第{0}話|{0}화|第{0}话
Ch. {#0} of {1}|Cap. {0} de {1}|Chap. {0} sur {1}|Cap. {0} de {1}|{0}/{1}話|{0}/{1}화|第{0}/{1}话
Vol. {#0} of {#1}|Vol. {0} de {1}|Vol. {0} sur {1}|Vol. {0} de {1}|{0}/{1}巻|{0}/{1}권|第{0}/{1}卷
{#0} (sample)|{0} (muestra)|{0} (exemple)|{0} (amostra)|{0}（サンプル）|{0} (샘플)|{0}（示例）
saved|guardado|enregistré|salvo|保存済み|저장됨|已保存
sample time|hora de muestra|heure d’exemple|hora de exemplo|サンプルの時刻|샘플 시간|示例时间
Sample|Muestra|Exemple|Amostra|サンプル|샘플|示例
Sample alert, not a real update|Alerta de muestra, no es una actualización real|Alerte d’exemple, pas une vraie mise à jour|Alerta de amostra, não é uma atualização real|サンプルの通知です（実際の更新ではありません）|샘플 알림이며 실제 업데이트가 아닙니다|示例提醒，并非真实更新
Sample alert: not a real update|Alerta de muestra: no es una actualización real|Alerte d’exemple : pas une vraie mise à jour|Alerta de amostra: não é uma atualização real|サンプルの通知：実際の更新ではありません|샘플 알림: 실제 업데이트가 아닙니다|示例提醒：并非真实更新
Continue Reading|Seguir leyendo|Reprendre la lecture|Continuar lendo|続きを読む|이어 읽기|继续阅读
Resume|Reanudar|Reprendre|Retomar|再開|이어서 읽기|继续
Resume Ch. {#0}, page {#1}|Reanudar cap. {0}, página {1}|Reprendre chap. {0}, page {1}|Retomar cap. {0}, página {1}|第{0}話 {1}ページから再開|{0}화 {1}페이지부터 이어서|从第{0}话第{1}页继续
Resume page {#0}|Reanudar en la página {0}|Reprendre à la page {0}|Retomar na página {0}|{0}ページから再開|{0}페이지부터 이어서|从第{0}页继续
Start reading|Empezar a leer|Commencer la lecture|Começar a ler|読み始める|읽기 시작|开始阅读
Find your next read|Encuentra tu próxima lectura|Trouvez votre prochaine lecture|Encontre sua próxima leitura|次に読む作品を探す|다음 읽을거리 찾기|发现下一部好作品
See all|Ver todo|Tout voir|Ver tudo|すべて見る|모두 보기|查看全部
See what's trending|Ver lo que es tendencia|Voir les tendances|Ver o que está em alta|人気作品を見る|인기 작품 보기|查看热门
Trending|Tendencias|Tendances|Em alta|トレンド|인기|热门
Recently Updated|Actualizados recientemente|Récemment mis à jour|Atualizados recentemente|最近更新|최근 업데이트|最近更新
Recently Added|Añadidos recientemente|Récemment ajoutés|Adicionados recentemente|最近追加|최근 추가|最近添加
Browse all Titles|Ver todos los títulos|Parcourir tous les titres|Ver todos os títulos|すべての作品を見る|전체 작품 보기|浏览全部作品
A to Z|De la A a la Z|De A à Z|De A a Z|A→Z順|가나다순|按字母顺序
Sort by|Ordenar por|Trier par|Ordenar por|並べ替え|정렬 기준|排序方式
Recently read|Leídos recientemente|Lus récemment|Lidos recentemente|最近読んだ順|최근 읽은 순|最近阅读
Most progress|Más progreso|Plus de progression|Mais progresso|進行度が高い順|진행도 높은 순|进度最多
Least progress|Menos progreso|Moins de progression|Menos progresso|進行度が低い順|진행도 낮은 순|进度最少
Reading|Leyendo|En cours de lecture|Lendo|読書中|읽는 중|在读
Wishlist|Lista de deseos|Liste d’envies|Lista de desejos|読みたい|읽고 싶은 작품|想读
Favorites|Favoritos|Favoris|Favoritos|お気に入り|즐겨찾기|最爱
All|Todos|Tous|Todos|すべて|전체|全部
{0} ({#1})|{0} ({1})|{0} ({1})|{0} ({1})|{0}（{1}）|{0} ({1})|{0}（{1}）
{0} ({#1} off)|{0} ({1} desactivados)|{0} ({1} désactivés)|{0} ({1} desativados)|{0}（{1}件オフ）|{0} ({1}개 꺼짐)|{0}（{1}项已关）
Your Collection|Tu colección|Votre collection|Sua coleção|あなたのコレクション|내 컬렉션|我的收藏
Your collection is empty|Tu colección está vacía|Votre collection est vide|Sua coleção está vazia|コレクションは空です|컬렉션이 비어 있습니다|你的收藏还是空的
Nothing in {0} yet|Aún no hay nada en {0}|Rien dans {0} pour l’instant|Ainda não há nada em {0}|{0}にはまだ何もありません|{0}에 아직 아무것도 없습니다|{0} 中还没有内容
Save a series and it will show up here with your progress and its alerts.|Guarda una serie y aparecerá aquí con tu progreso y sus alertas.|Enregistrez une série et elle apparaîtra ici avec votre progression et ses alertes.|Salve uma série e ela aparecerá aqui com seu progresso e seus alertas.|シリーズを保存すると、進行状況と通知とともにここに表示されます。|시리즈를 저장하면 진행 상황 및 알림과 함께 여기에 표시됩니다.|收藏作品后，它会连同你的进度和提醒一起显示在这里。
Save an ongoing series and its new chapters will show up here.|Guarda una serie en emisión y sus nuevos capítulos aparecerán aquí.|Enregistrez une série en cours et ses nouveaux chapitres apparaîtront ici.|Salve uma série em andamento e os novos capítulos aparecerão aqui.|連載中のシリーズを保存すると、新しい章がここに表示されます。|연재 중인 시리즈를 저장하면 새 챕터가 여기에 표시됩니다.|收藏连载中的作品后，新章节会显示在这里。
Find more series to save|Encuentra más series para guardar|Trouvez d’autres séries à enregistrer|Encontre mais séries para salvar|保存するシリーズをもっと探す|저장할 시리즈 더 찾기|发现更多作品来收藏
Find a series to save|Busca una serie para guardar|Trouvez une série à enregistrer|Encontre uma série para salvar|保存するシリーズを探す|저장할 시리즈 찾기|找一部作品来收藏
Remove|Quitar|Retirer|Remover|削除|삭제|移除
Undo|Deshacer|Annuler|Desfazer|元に戻す|실행 취소|撤销
Remove this title?|¿Quitar este título?|Retirer ce titre ?|Remover este título?|この作品を削除しますか？|이 작품을 삭제할까요?|移除这部作品？
Removed {0}|Se quitó {0}|{0} retiré|{0} removido|{0}を削除しました|{0} 삭제됨|已移除 {0}
+ Save|+ Guardar|+ Enregistrer|+ Salvar|+ 保存|+ 저장|+ 收藏
✓ Saved|✓ Guardado|✓ Enregistré|✓ Salvo|✓ 保存済み|✓ 저장됨|✓ 已收藏
+ Save to Collection|+ Guardar en la colección|+ Enregistrer dans la collection|+ Salvar na coleção|+ コレクションに保存|+ 컬렉션에 저장|+ 加入收藏
☆ Add favorite|☆ Añadir a favoritos|☆ Ajouter aux favoris|☆ Favoritar|☆ お気に入りに追加|☆ 즐겨찾기 추가|☆ 添加到最爱
★ Favorite|★ Favorito|★ Favori|★ Favorito|★ お気に入り|★ 즐겨찾기|★ 最爱
List|Lista|Liste|Lista|リスト|목록|列表
Mark caught up|Marcar como al día|Marquer comme à jour|Marcar como em dia|最新話まで読了にする|최신 화까지 읽음 표시|标记为已追平
Mark all as Read|Marcar todo como leído|Tout marquer comme lu|Marcar tudo como lido|すべて既読にする|모두 읽음으로 표시|全部标为已读
View all notifications|Ver todas las notificaciones|Voir toutes les notifications|Ver todas as notificações|すべての通知を見る|모든 알림 보기|查看全部通知
No alerts yet|Aún no hay alertas|Aucune alerte pour l’instant|Ainda não há alertas|通知はまだありません|아직 알림이 없습니다|暂无提醒
New|Nuevo|Nouveau|Novo|新着|새 알림|新
Earlier|Anteriores|Plus tôt|Anteriores|以前|이전|更早
Later|Más tarde|Plus tard|Mais tarde|あとで|나중에|稍后
Today|Hoy|Aujourd’hui|Hoje|今日|오늘|今天
today|hoy|aujourd’hui|hoje|今日|오늘|今天
just now|justo ahora|à l’instant|agora mesmo|たった今|방금|刚刚
a while ago|hace un tiempo|il y a un moment|há algum tempo|しばらく前|꽤 전|有一阵子了
{#0} min ago|hace {0} min|il y a {0} min|há {0} min|{0}分前|{0}분 전|{0}分钟前
{#0}m ago|hace {0} min|il y a {0} min|há {0} min|{0}分前|{0}분 전|{0}分钟前
{#0} hr ago|hace {0} h|il y a {0} h|há {0} h|{0}時間前|{0}시간 전|{0}小时前
1 day ago|hace 1 día|il y a 1 jour|há 1 dia|1日前|1일 전|1天前
{#0} days ago|hace {0} días|il y a {0} jours|há {0} dias|{0}日前|{0}일 전|{0}天前
1 month ago|hace 1 mes|il y a 1 mois|há 1 mês|1か月前|1개월 전|1个月前
{#0} months ago|hace {0} meses|il y a {0} mois|há {0} meses|{0}か月前|{0}개월 전|{0}个月前
Updated {0}|Actualizado {0}|Mis à jour {0}|Atualizado {0}|{0}に更新|{0} 업데이트|{0}更新
early {0}|a principios de {0}|début {0}|início de {0}|{0}上旬|{0} 초|{0}上旬
mid-{0}|mediados de {0}|mi-{0}|meados de {0}|{0}中旬|{0} 중순|{0}中旬
Latest update|Última actualización|Dernière mise à jour|Última atualização|最新の更新|최신 업데이트|最新更新
Latest Chapter: {0}|Último capítulo: {0}|Dernier chapitre : {0}|Último capítulo: {0}|最新話：{0}|최신 화: {0}|最新章节：{0}
{0} is out|{0} ya está disponible|{0} est sorti|{0} já saiu|{0}が公開されました|{0} 공개됨|{0} 已更新
Final chapter {#0}|Capítulo final {0}|Chapitre final {0}|Capítulo final {0}|最終話 {0}|마지막 화 {0}|最终话 {0}
New Chapter: {0}|Nuevo capítulo: {0}|Nouveau chapitre : {0}|Novo capítulo: {0}|新章：{0}|새 챕터: {0}|新章节：{0}
Series Ended: {0}|Serie finalizada: {0}|Série terminée : {0}|Série encerrada: {0}|連載終了：{0}|연재 종료: {0}|作品完结：{0}
Real update, {0}, checked {1}. Source: {2}|Actualización real, {0}, comprobada el {1}. Fuente: {2}|Vraie mise à jour, {0}, vérifiée le {1}. Source : {2}|Atualização real, {0}, verificada em {1}. Fonte: {2}|実際の更新、{0}、{1}に確認。出典：{2}|실제 업데이트, {0}, {1} 확인. 출처: {2}|真实更新，{0}，{1} 核实。来源：{2}
Real update, checked {0} (a saved snapshot, not live). Source: {1}|Actualización real, comprobada el {0} (una instantánea guardada, no en vivo). Fuente: {1}|Vraie mise à jour, vérifiée le {0} (un instantané enregistré, pas en direct). Source : {1}|Atualização real, verificada em {0} (um instantâneo salvo, não ao vivo). Fonte: {1}|実際の更新、{0}に確認（保存済みのスナップショットでリアルタイムではありません）。出典：{1}|실제 업데이트, {0} 확인 (저장된 스냅샷이며 실시간이 아닙니다). 출처: {1}|真实更新，{0} 核实（已保存的快照，非实时）。来源：{1}
Alerts follow your collection. Titles with a real update show the latest chapter found in a dated check on {0}; this is a saved snapshot, not a live feed. Other ongoing titles show sample alerts.|Las alertas siguen tu colección. Los títulos con una actualización real muestran el último capítulo encontrado en una comprobación con fecha del {0}; es una instantánea guardada, no una fuente en vivo. Los demás títulos en emisión muestran alertas de muestra.|Les alertes suivent votre collection. Les titres avec une vraie mise à jour affichent le dernier chapitre trouvé lors d’une vérification datée du {0} ; il s’agit d’un instantané enregistré, pas d’un flux en direct. Les autres titres en cours affichent des alertes d’exemple.|Os alertas acompanham sua coleção. Títulos com atualização real mostram o último capítulo encontrado em uma verificação datada de {0}; é um instantâneo salvo, não um feed ao vivo. Os demais títulos em andamento mostram alertas de amostra.|通知はコレクションに連動します。実際の更新がある作品には、{0}の確認で見つかった最新話が表示されます。これは保存済みのスナップショットで、リアルタイムではありません。その他の連載作品にはサンプルの通知が表示されます。|알림은 컬렉션을 따라갑니다. 실제 업데이트가 있는 작품은 {0}에 확인한 최신 챕터를 보여 줍니다. 저장된 스냅샷이며 실시간이 아닙니다. 그 밖의 연재 작품은 샘플 알림을 보여 줍니다.|提醒会跟随你的收藏。有真实更新的作品会显示 {0} 核实时发现的最新章节；这是已保存的快照，并非实时数据。其他连载作品显示的是示例提醒。
No real update information has been checked for this title yet, so alerts for it are samples.|Aún no se ha comprobado información de actualización real para este título, así que sus alertas son de muestra.|Aucune information de mise à jour réelle n’a encore été vérifiée pour ce titre ; ses alertes sont donc des exemples.|Ainda não foram verificadas informações reais de atualização deste título, então os alertas dele são de amostra.|この作品の実際の更新情報はまだ確認されていないため、通知はサンプルです。|이 작품의 실제 업데이트 정보는 아직 확인되지 않아 알림은 샘플입니다.|尚未核实该作品的真实更新信息，因此它的提醒只是示例。
Because you read {0}|Porque leíste {0}|Parce que vous avez lu {0}|Porque você leu {0}|{0}を読んだあなたに|{0}을(를) 읽었기 때문에|因为你读过 {0}
Picked from your recent reads|Elegido a partir de tus lecturas recientes|Choisi d’après vos lectures récentes|Escolhido com base nas suas leituras recentes|最近読んだ作品から選びました|최근 읽은 작품을 바탕으로 골랐어요|根据你最近的阅读挑选
Your preferences hide all trending titles.|Tus preferencias ocultan todos los títulos en tendencia.|Vos préférences masquent tous les titres tendance.|Suas preferências ocultam todos os títulos em alta.|設定によりトレンド作品がすべて非表示になっています。|환경설정 때문에 인기 작품이 모두 숨겨져 있습니다.|你的偏好隐藏了所有热门作品。
Summary|Resumen|Résumé|Resumo|あらすじ|줄거리|简介
Spoiler-free summary|Resumen sin spoilers|Résumé sans spoilers|Resumo sem spoilers|ネタバレなしのあらすじ|스포일러 없는 줄거리|无剧透简介
No summary added yet.|Aún no se ha añadido un resumen.|Aucun résumé n’a encore été ajouté.|Nenhum resumo adicionado ainda.|あらすじはまだありません。|아직 줄거리가 없습니다.|暂无简介。
Genres|Géneros|Genres|Gêneros|ジャンル|장르|类型
Themes|Temas|Thèmes|Temas|テーマ|테마|主题
Formats|Formatos|Formats|Formatos|形式|형식|形式
Demographics|Demografía|Publics cibles|Públicos-alvo|読者層|독자층|受众
Not listed|No figura|Non listé|Não listado|記載なし|미기재|未列出
Preview panels|Paneles de vista previa|Aperçu des planches|Painéis de prévia|プレビュー|미리보기 컷|预览画面
Go to chapter|Ir al capítulo|Aller au chapitre|Ir para o capítulo|章へ移動|챕터로 이동|前往章节
Show|Mostrar|Afficher|Mostrar|表示|표시|显示
Other names|Otros nombres|Autres noms|Outros nomes|別名|다른 이름|其他名称
Also known as|También conocido como|Aussi connu sous le nom de|Também conhecido como|別名|다른 이름|又名
Names in other languages were added by Claude from memory, not taken from the source sites, so some may be wrong or missing.|Los nombres en otros idiomas los añadió Claude de memoria, no provienen de los sitios de origen, así que algunos pueden ser incorrectos o faltar.|Les noms dans d’autres langues ont été ajoutés par Claude de mémoire, pas depuis les sites sources ; certains peuvent être inexacts ou manquer.|Os nomes em outros idiomas foram adicionados pelo Claude de memória, não vêm dos sites de origem, então alguns podem estar errados ou faltar.|他言語の名称はClaudeが記憶をもとに追加したもので、出典サイトのものではないため、誤りや抜けがある場合があります。|다른 언어의 이름은 출처 사이트가 아니라 Claude가 기억에 의존해 추가한 것이라 틀리거나 빠진 것이 있을 수 있습니다.|其他语言的名称是 Claude 凭记忆添加的，并非来自来源网站，可能有误或缺失。
Matches the name: {0}|Coincide con el nombre: {0}|Correspond au nom : {0}|Corresponde ao nome: {0}|一致した名称：{0}|일치한 이름: {0}|匹配名称：{0}
Page|Página|Page|Página|ページ|페이지|页
Page {#0} of {#1}|Página {0} de {1}|Page {0} sur {1}|Página {0} de {1}|{1}ページ中{0}ページ|{1}페이지 중 {0}페이지|第 {0} / {1} 页
Next →|Siguiente →|Suivant →|Próximo →|次へ →|다음 →|下一页 →
← Previous|← Anterior|← Précédent|← Anterior|← 前へ|← 이전|← 上一页
← Back|← Volver|← Retour|← Voltar|← 戻る|← 뒤로|← 返回
Next: {0}|Siguiente: {0}|Suivant : {0}|Próximo: {0}|次：{0}|다음: {0}|下一章：{0}
✓ Progress saves automatically|✓ El progreso se guarda automáticamente|✓ La progression est enregistrée automatiquement|✓ O progresso é salvo automaticamente|✓ 進行状況は自動保存されます|✓ 진행 상황이 자동으로 저장됩니다|✓ 进度自动保存
Original sample artwork drawn for this prototype, not the real pages. Arrow keys also turn pages.|Arte de muestra original dibujado para este prototipo, no las páginas reales. Las teclas de flecha también cambian de página.|Illustrations d’exemple originales dessinées pour ce prototype, pas les vraies pages. Les touches fléchées tournent aussi les pages.|Arte de amostra original desenhada para este protótipo, não as páginas reais. As teclas de seta também viram as páginas.|このプロトタイプ用に描いたオリジナルのサンプル画像で、実際のページではありません。矢印キーでもページをめくれます。|이 프로토타입을 위해 그린 샘플 그림이며 실제 페이지가 아닙니다. 방향키로도 페이지를 넘길 수 있습니다.|这是为本原型绘制的原创示例画面，并非真实页面。也可以用方向键翻页。
Toggle read state|Alternar estado de lectura|Basculer l’état de lecture|Alternar estado de leitura|既読を切り替え|읽음 상태 전환|切换已读状态
Open the reader|Abrir el lector|Ouvrir le lecteur|Abrir o leitor|リーダーを開く|리더 열기|打开阅读器
Reading progress for {0}|Progreso de lectura de {0}|Progression de lecture de {0}|Progresso de leitura de {0}|{0}の読書進行状況|{0} 읽기 진행 상황|{0} 的阅读进度
Rating {0} out of 5 (sample)|Valoración {0} de 5 (muestra)|Note {0} sur 5 (exemple)|Nota {0} de 5 (amostra)|評価 5段階中{0}（サンプル）|5점 만점에 {0}점 (샘플)|评分 {0} / 5（示例）
{#0}% read|{0} % leído|{0} % lu|{0}% lido|{0}%既読|{0}% 읽음|已读 {0}%
Last read {0}|Última lectura {0}|Dernière lecture {0}|Última leitura {0}|最終閲覧 {0}|마지막으로 읽음 {0}|上次阅读 {0}
{#0} Results|{0} resultados|{0} résultats|{0} resultados|{0}件の結果|결과 {0}건|{0} 个结果
{#0} Result|{0} resultado|{0} résultat|{0} resultado|{0}件の結果|결과 {0}건|{0} 个结果
{#0} Filters Selected|{0} filtros seleccionados|{0} filtres sélectionnés|{0} filtros selecionados|フィルター{0}件選択中|필터 {0}개 선택됨|已选 {0} 个筛选
{#0} Filter Selected|{0} filtro seleccionado|{0} filtre sélectionné|{0} filtro selecionado|フィルター{0}件選択中|필터 {0}개 선택됨|已选 {0} 个筛选
({#0} hidden by {1})|({0} ocultos por {1})|({0} masqués par {1})|({0} ocultos por {1})|（{1}により{0}件を非表示）|({1}에 의해 {0}개 숨김)|（{0} 部被{1}隐藏）
preferences|tus preferencias|vos préférences|suas preferências|設定|환경설정|偏好设置
content preferences|tus preferencias de contenido|vos préférences de contenu|suas preferências de conteúdo|コンテンツ設定|콘텐츠 환경설정|内容偏好
Showing {#0} of {#1}|Mostrando {0} de {1}|Affichage de {0} sur {1}|Mostrando {0} de {1}|{1}件中{0}件を表示|{1}개 중 {0}개 표시|显示 {0} / {1}
Showing {#0} of {#1} titles|Mostrando {0} de {1} títulos|Affichage de {0} titres sur {1}|Mostrando {0} de {1} títulos|{1}作品中{0}作品を表示|작품 {1}개 중 {0}개 표시|显示 {0} / {1} 部作品
Show more|Mostrar más|Afficher plus|Mostrar mais|もっと見る|더 보기|显示更多
Show all {0}|Mostrar todo ({0})|Tout afficher ({0})|Mostrar tudo ({0})|すべて表示（{0}）|모두 표시 ({0})|显示全部（{0}）
Reset Filter|Restablecer filtros|Réinitialiser les filtres|Redefinir filtros|フィルターをリセット|필터 초기화|重置筛选
Reset search|Restablecer búsqueda|Réinitialiser la recherche|Redefinir busca|検索をリセット|검색 초기화|重置搜索
Reset to defaults|Restablecer valores predeterminados|Rétablir les valeurs par défaut|Restaurar padrões|初期設定に戻す|기본값으로 재설정|恢复默认设置
No titles match.|Ningún título coincide.|Aucun titre ne correspond.|Nenhum título corresponde.|一致する作品がありません。|일치하는 작품이 없습니다.|没有匹配的作品。
No series found|No se encontraron series|Aucune série trouvée|Nenhuma série encontrada|シリーズが見つかりません|시리즈를 찾을 수 없습니다|未找到作品
Check the spelling, try a first letter, or reset the filters.|Revisa la ortografía, prueba con una letra inicial o restablece los filtros.|Vérifiez l’orthographe, essayez une première lettre ou réinitialisez les filtres.|Verifique a ortografia, tente uma letra inicial ou redefina os filtros.|スペルを確認するか、頭文字で試すか、フィルターをリセットしてください。|철자를 확인하거나 첫 글자로 검색하거나 필터를 초기화해 보세요.|请检查拼写、试试首字母，或重置筛选条件。
Search titles in any language, authors, years|Busca títulos en cualquier idioma, autores, años|Recherchez des titres dans n’importe quelle langue, auteurs, années|Busque títulos em qualquer idioma, autores, anos|どの言語のタイトルでも、作者・年でも検索|어떤 언어의 제목이든, 작가, 연도로 검색|用任意语言搜索标题、作者、年份
Search the catalog|Buscar en el catálogo|Rechercher dans le catalogue|Buscar no catálogo|カタログを検索|카탈로그 검색|搜索作品库
Search tags|Buscar etiquetas|Rechercher des étiquettes|Buscar tags|タグを検索|태그 검색|搜索标签
Type to add a tag, press Enter...|Escribe para añadir una etiqueta y pulsa Enter...|Tapez pour ajouter une étiquette, puis Entrée...|Digite para adicionar uma tag e pressione Enter...|入力してタグを追加、Enterキーで確定...|태그를 입력하고 Enter를 누르세요...|输入以添加标签，按 Enter 确认...
Click to include, again to exclude|Clic para incluir, otra vez para excluir|Cliquez pour inclure, de nouveau pour exclure|Clique para incluir, de novo para excluir|クリックで含める、もう一度クリックで除外|클릭하면 포함, 다시 클릭하면 제외|点击包含，再次点击排除
Match mode|Modo de coincidencia|Mode de correspondance|Modo de correspondência|一致モード|일치 모드|匹配模式
MATCH|COINCIDIR|CORRESPONDANCE|CORRESPONDER|一致条件|일치 조건|匹配
AND|Y|ET|E|AND|AND|且
OR|O|OU|OU|OR|OR|或
No tag matches that.|Ninguna etiqueta coincide.|Aucune étiquette ne correspond.|Nenhuma tag corresponde.|一致するタグがありません。|일치하는 태그가 없습니다.|没有匹配的标签。
GENRES|GÉNEROS|GENRES|GÊNEROS|ジャンル|장르|类型
THEMES|TEMAS|THÈMES|TEMAS|テーマ|테마|主题
FORMATS|FORMATOS|FORMATS|FORMATOS|形式|형식|形式
DEMOGRAPHIC|DEMOGRAFÍA|PUBLIC CIBLE|PÚBLICO-ALVO|読者層|독자층|受众
TAGS|ETIQUETAS|ÉTIQUETTES|TAGS|タグ|태그|标签
Genre|Género|Genre|Gênero|ジャンル|장르|题材
Type|Tipo|Type|Tipo|種類|유형|类型
Status|Estado|Statut|Status|ステータス|상태|状态
Language|Idioma|Langue|Idioma|言語|언어|语言
Content Rating|Clasificación de contenido|Classification du contenu|Classificação de conteúdo|コンテンツレーティング|콘텐츠 등급|内容分级
Title|Título|Titre|Título|タイトル|제목|标题
Author|Autor|Auteur|Autor|作者|작가|作者
Year|Año|Année|Ano|年|연도|年份
Release year|Año de lanzamiento|Année de sortie|Ano de lançamento|発売年|출간 연도|发行年份
Content Preferences|Preferencias de contenido|Préférences de contenu|Preferências de conteúdo|コンテンツ設定|콘텐츠 환경설정|内容偏好
Hide titles from your home feed by tag, type or demographics.|Oculta títulos de tu inicio por etiqueta, tipo o demografía.|Masquez des titres de votre accueil par étiquette, type ou public cible.|Oculte títulos do seu início por tag, tipo ou público-alvo.|タグ・種類・読者層でホームに表示する作品を絞り込めます。|태그, 유형, 독자층별로 홈 피드의 작품을 숨길 수 있습니다.|按标签、类型或受众隐藏首页中的作品。
Maturity ratings you want to see|Clasificaciones de madurez que quieres ver|Classifications de maturité que vous souhaitez voir|Classificações de maturidade que você quer ver|表示したい年齢区分|보고 싶은 연령 등급|想要显示的分级
Target audiences you want visible|Públicos objetivo que quieres ver|Publics cibles que vous souhaitez voir|Públicos-alvo que você quer ver|表示したい読者層|보이게 할 독자층|想要显示的受众
Formats you want to see|Formatos que quieres ver|Formats que vous souhaitez voir|Formatos que você quer ver|表示したい形式|보고 싶은 형식|想要显示的形式
Blocked Genres|Géneros bloqueados|Genres bloqués|Gêneros bloqueados|ブロックするジャンル|차단한 장르|已屏蔽的类型
Blocked Themes|Temas bloqueados|Thèmes bloqués|Temas bloqueados|ブロックするテーマ|차단한 테마|已屏蔽的主题
Switch a genre Off to hide titles tagged with it|Desactiva un género para ocultar los títulos con esa etiqueta|Désactivez un genre pour masquer les titres qui l’ont|Desative um gênero para ocultar os títulos com essa tag|ジャンルをオフにすると、そのタグの作品が非表示になります|장르를 끄면 해당 태그가 붙은 작품이 숨겨집니다|关闭某个类型即可隐藏带该标签的作品
Switch a theme Off to hide titles tagged with it|Desactiva un tema para ocultar los títulos con esa etiqueta|Désactivez un thème pour masquer les titres qui l’ont|Desative um tema para ocultar os títulos com essa tag|テーマをオフにすると、そのタグの作品が非表示になります|테마를 끄면 해당 태그가 붙은 작품이 숨겨집니다|关闭某个主题即可隐藏带该标签的作品
Preferences reset|Preferencias restablecidas|Préférences réinitialisées|Preferências redefinidas|設定をリセットしました|환경설정이 초기화되었습니다|偏好已重置
Reset content preferences?|¿Restablecer las preferencias de contenido?|Réinitialiser les préférences de contenu ?|Redefinir as preferências de conteúdo?|コンテンツ設定をリセットしますか？|콘텐츠 환경설정을 초기화할까요?|重置内容偏好？
You are signed out. These choices apply on this device only.|Has cerrado sesión. Estas opciones se aplican solo en este dispositivo.|Vous êtes déconnecté. Ces choix s’appliquent uniquement à cet appareil.|Você saiu da conta. Essas escolhas valem apenas neste dispositivo.|ログアウト中です。この設定はこのデバイスにのみ適用されます。|로그아웃 상태입니다. 이 설정은 이 기기에만 적용됩니다.|你已退出登录。这些选择仅适用于此设备。
Site Language|Idioma del sitio|Langue du site|Idioma do site|サイトの言語|사이트 언어|网站语言
Choose how the site speaks to you|Elige cómo te habla el sitio|Choisissez la langue dans laquelle le site vous parle|Escolha como o site fala com você|サイトの表示言語を選びます|사이트가 사용할 언어를 선택하세요|选择网站使用的语言
Choose how the site speaks to you and what about.|Elige cómo te habla el sitio y de qué.|Choisissez comment le site vous parle et de quoi.|Escolha como o site fala com você e sobre o quê.|サイトの表示言語や通知の内容を選びます。|사이트가 어떤 언어로, 어떤 내용을 알려 줄지 선택하세요.|选择网站的语言以及要接收的内容。
New Chapter Emails|Correos de nuevos capítulos|E-mails de nouveaux chapitres|E-mails de novos capítulos|新章メール|새 챕터 이메일|新章节邮件
Email me when a series in my collection updates.|Envíame un correo cuando se actualice una serie de mi colección.|Envoyez-moi un e-mail quand une série de ma collection est mise à jour.|Envie um e-mail quando uma série da minha coleção for atualizada.|コレクションのシリーズが更新されたらメールで知らせます。|내 컬렉션의 시리즈가 업데이트되면 이메일로 알려 줍니다.|收藏的作品更新时给我发邮件。
Site News|Novedades del sitio|Actualités du site|Novidades do site|サイトのお知らせ|사이트 소식|网站动态
Occasional emails about features and changes.|Correos ocasionales sobre funciones y cambios.|E-mails occasionnels sur les fonctionnalités et les changements.|E-mails ocasionais sobre recursos e mudanças.|機能や変更についてときどきメールでお知らせします。|기능과 변경 사항에 대한 이메일을 가끔 보냅니다.|偶尔发送有关功能和变更的邮件。
Reading comfort|Comodidad de lectura|Confort de lecture|Conforto de leitura|読みやすさ|읽기 편의|阅读舒适度
Text Size|Tamaño del texto|Taille du texte|Tamanho do texto|文字サイズ|글자 크기|文字大小
Text size|Tamaño del texto|Taille du texte|Tamanho do texto|文字サイズ|글자 크기|文字大小
Make text larger across the site.|Aumenta el texto en todo el sitio.|Agrandissez le texte sur tout le site.|Aumente o texto em todo o site.|サイト全体の文字を大きくします。|사이트 전체의 글자를 키웁니다.|放大整个网站的文字。
Normal|Normal|Normal|Normal|標準|보통|标准
Large|Grande|Grand|Grande|大|크게|大
Extra large|Muy grande|Très grand|Extra grande|特大|아주 크게|特大
Strong Contrast|Contraste fuerte|Contraste fort|Contraste forte|高コントラスト|강한 대비|高对比度
Strong contrast|Contraste fuerte|Contraste fort|Contraste forte|高コントラスト|강한 대비|高对比度
Use black text, white backgrounds and bold borders.|Usa texto negro, fondos blancos y bordes gruesos.|Utilisez du texte noir, des fonds blancs et des bordures épaisses.|Use texto preto, fundos brancos e bordas grossas.|黒い文字、白い背景、太い枠線を使います。|검은 글자, 흰 배경, 굵은 테두리를 사용합니다.|使用黑色文字、白色背景和粗边框。
Theme|Tema|Thème|Tema|テーマ|테마|主题
Light|Claro|Clair|Claro|ライト|라이트|浅色
Dark|Oscuro|Sombre|Escuro|ダーク|다크|深色
Match my device|Igual que mi dispositivo|Suivre mon appareil|Seguir meu dispositivo|デバイスに合わせる|기기 설정 따르기|跟随我的设备
Light or dark colors. Match my device follows your phone or computer.|Colores claros u oscuros. «Igual que mi dispositivo» sigue tu teléfono o computadora.|Couleurs claires ou sombres. « Suivre mon appareil » suit votre téléphone ou ordinateur.|Cores claras ou escuras. “Seguir meu dispositivo” acompanha seu celular ou computador.|明るい色か暗い色を選べます。「デバイスに合わせる」はスマホやパソコンの設定に従います。|밝은 색 또는 어두운 색을 선택합니다. ‘기기 설정 따르기’는 휴대폰이나 컴퓨터 설정을 따릅니다.|浅色或深色。“跟随我的设备”会跟随手机或电脑的设置。
On|Activado|Activé|Ativado|オン|켜짐|开
Off|Desactivado|Désactivé|Desativado|オフ|꺼짐|关
Find a setting|Buscar un ajuste|Trouver un paramètre|Encontrar uma configuração|設定を探す|설정 찾기|查找设置
Try “email” or “contrast”|Prueba “correo” o “contraste”|Essayez « e-mail » ou « contraste »|Tente “e-mail” ou “contraste”|「メール」や「コントラスト」で試す|“이메일”이나 “대비”를 입력해 보세요|试试“邮件”或“对比度”
No setting matches that search.|Ningún ajuste coincide con la búsqueda.|Aucun paramètre ne correspond à cette recherche.|Nenhuma configuração corresponde à busca.|一致する設定がありません。|일치하는 설정이 없습니다.|没有匹配的设置。
Are you sure you want to change this?|¿Seguro que quieres cambiar esto?|Voulez-vous vraiment modifier ceci ?|Tem certeza de que deseja alterar isto?|本当に変更しますか？|정말 변경할까요?|确定要更改吗？
Yes, change it|Sí, cambiar|Oui, modifier|Sim, alterar|はい、変更する|예, 변경합니다|是，更改
No, keep it|No, dejarlo|Non, conserver|Não, manter|いいえ、そのまま|아니요, 유지|否，保持不变
Cancel|Cancelar|Annuler|Cancelar|キャンセル|취소|取消
Not now|Ahora no|Pas maintenant|Agora não|あとで|나중에|暂不
Reset all settings?|¿Restablecer todos los ajustes?|Réinitialiser tous les paramètres ?|Redefinir todas as configurações?|すべての設定をリセットしますか？|모든 설정을 초기화할까요?|重置所有设置？
Language, email and reading comfort settings return to their defaults.|Los ajustes de idioma, correo y comodidad de lectura vuelven a sus valores predeterminados.|Les paramètres de langue, d’e-mail et de confort de lecture reviennent à leurs valeurs par défaut.|As configurações de idioma, e-mail e conforto de leitura voltam ao padrão.|言語、メール、読みやすさの設定が初期状態に戻ります。|언어, 이메일, 읽기 편의 설정이 기본값으로 돌아갑니다.|语言、邮件和阅读舒适度设置将恢复默认。
Yes, reset|Sí, restablecer|Oui, réinitialiser|Sim, redefinir|はい、リセットする|예, 초기화|是，重置
Settings reset to defaults|Ajustes restablecidos|Paramètres réinitialisés|Configurações redefinidas|設定を初期化しました|설정이 초기화되었습니다|设置已恢复默认
{0} updated|{0} actualizado|{0} mis à jour|{0} atualizado|{0}を更新しました|{0} 업데이트됨|{0} 已更新
Saved {0}.|Se guardó {0}.|{0} enregistré.|{0} salvo.|{0}に設定しました。|{0}(으)로 저장했습니다.|已保存为{0}。
Manage Manga (Admin)|Gestionar manga (administrador)|Gérer les mangas (admin)|Gerenciar mangás (admin)|マンガの管理（管理者）|만화 관리 (관리자)|管理漫画（管理员）
Manage Manga|Gestionar manga|Gérer les mangas|Gerenciar mangás|マンガの管理|만화 관리|管理漫画
Update public information|Actualizar información pública|Mettre à jour les informations publiques|Atualizar informações públicas|公開情報を更新|공개 정보 업데이트|更新公开信息
+ Add title|+ Añadir título|+ Ajouter un titre|+ Adicionar título|+ 作品を追加|+ 작품 추가|+ 添加作品
Actions|Acciones|Actions|Ações|操作|작업|操作
Edit|Editar|Modifier|Editar|編集|편집|编辑
Admins only|Solo administradores|Réservé aux administrateurs|Somente administradores|管理者のみ|관리자 전용|仅限管理员
Save title|Guardar título|Enregistrer le titre|Salvar título|作品を保存|작품 저장|保存作品
Main genre|Género principal|Genre principal|Gênero principal|メインジャンル|주요 장르|主要类型
Cover image (optional, use art you have permission to use)|Imagen de portada (opcional; usa arte que tengas permiso de usar)|Image de couverture (facultatif ; utilisez des illustrations que vous avez le droit d’utiliser)|Imagem de capa (opcional; use arte que você tenha permissão para usar)|カバー画像（任意。使用許可のある画像を使ってください）|표지 이미지 (선택, 사용 허가가 있는 그림만 사용하세요)|封面图片（可选，请使用你有权使用的图片）
Remove current image|Quitar la imagen actual|Supprimer l’image actuelle|Remover a imagem atual|現在の画像を削除|현재 이미지 삭제|移除当前图片
Possible duplicate|Posible duplicado|Doublon possible|Possível duplicata|重複の可能性|중복 가능성|可能重复
Added {0}|Se añadió {0}|{0} ajouté|{0} adicionado|{0}を追加しました|{0} 추가됨|已添加 {0}
Sign in required|Se requiere iniciar sesión|Connexion requise|Login necessário|ログインが必要です|로그인이 필요합니다|需要登录
Please Sign in or Create an account to use this feature.|Inicia sesión o crea una cuenta para usar esta función.|Connectez-vous ou créez un compte pour utiliser cette fonctionnalité.|Entre ou crie uma conta para usar este recurso.|この機能を使うには、ログインまたはアカウント作成が必要です。|이 기능을 사용하려면 로그인하거나 계정을 만드세요.|请登录或创建账户以使用此功能。
Logged out|Sesión cerrada|Déconnecté|Você saiu|ログアウトしました|로그아웃되었습니다|已退出登录
Profile saved|Perfil guardado|Profil enregistré|Perfil salvo|プロフィールを保存しました|프로필이 저장되었습니다|资料已保存
Moved to {0}|Movido a {0}|Déplacé vers {0}|Movido para {0}|{0}に移動しました|{0}(으)로 이동했습니다|已移至 {0}
{0} saved to your Wishlist|{0} guardado en tu lista de deseos|{0} enregistré dans votre liste d’envies|{0} salvo na sua lista de desejos|{0}を読みたいリストに保存しました|{0}을(를) 읽고 싶은 목록에 저장했습니다|{0} 已加入想读
{0} added to your Reading list|{0} añadido a tu lista de lectura|{0} ajouté à votre liste de lecture|{0} adicionado à sua lista de leitura|{0}を読書中リストに追加しました|{0}을(를) 읽는 중 목록에 추가했습니다|{0} 已加入在读
Caught up on {0} (Ch. {1})|Al día con {0} (cap. {1})|À jour sur {0} (chap. {1})|Em dia com {0} (cap. {1})|{0}を最新話まで読了にしました（第{1}話）|{0} 최신 화까지 읽음 처리 ({1}화)|已追平 {0}（第{1}话）
All notifications marked as read|Todas las notificaciones marcadas como leídas|Toutes les notifications sont marquées comme lues|Todas as notificações marcadas como lidas|すべての通知を既読にしました|모든 알림을 읽음으로 표시했습니다|已将所有通知标为已读
That image could not be read. Title not saved.|No se pudo leer esa imagen. No se guardó el título.|Cette image n’a pas pu être lue. Titre non enregistré.|Não foi possível ler essa imagem. Título não salvo.|その画像を読み込めませんでした。作品は保存されていません。|이미지를 읽을 수 없습니다. 작품이 저장되지 않았습니다.|无法读取该图片，作品未保存。
Page not found|Página no encontrada|Page introuvable|Página não encontrada|ページが見つかりません|페이지를 찾을 수 없습니다|找不到页面
Go home|Ir al inicio|Aller à l’accueil|Ir para o início|ホームへ|홈으로|返回首页
Skip to content|Saltar al contenido|Aller au contenu|Pular para o conteúdo|本文へスキップ|본문으로 건너뛰기|跳到主要内容
Menu|Menú|Menu|Menu|メニュー|메뉴|菜单
Main|Principal|Principal|Principal|メイン|메인|主导航
Home|Inicio|Accueil|Início|ホーム|홈|首页
Discover|Descubre|Découvrir|Descubra|発見|발견|发现
Read|Leer|Lire|Ler|読む|읽기|阅读
Connect|Conecta|Connecter|Conecte|つながる|연결|连接
Class prototype with sample data. Accounts are saved only in this browser. Use a password you don’t use anywhere else.|Prototipo de clase con datos de muestra. Las cuentas se guardan solo en este navegador. Usa una contraseña que no uses en ningún otro sitio.|Prototype de cours avec des données d’exemple. Les comptes sont enregistrés uniquement dans ce navigateur. Utilisez un mot de passe que vous n’utilisez nulle part ailleurs.|Protótipo de aula com dados de amostra. As contas são salvas apenas neste navegador. Use uma senha que você não use em nenhum outro lugar.|授業用プロトタイプで、データはサンプルです。アカウントはこのブラウザにのみ保存されます。他では使っていないパスワードを使ってください。|수업용 프로토타입이며 샘플 데이터를 사용합니다. 계정은 이 브라우저에만 저장됩니다. 다른 곳에서 쓰지 않는 비밀번호를 사용하세요.|这是带示例数据的课堂原型。账户只保存在此浏览器中。请使用你没有在其他地方使用过的密码。
to keep them with your account.|para conservarlas en tu cuenta.|pour les conserver avec votre compte.|para mantê-las na sua conta.|アカウントに保存するには。|계정에 보관하려면.|以便保存到你的账户。
to save your progress|para guardar tu progreso|pour enregistrer votre progression|para salvar seu progresso|進行状況を保存するには|진행 상황을 저장하려면|以保存你的进度
Safe|Seguro|Tout public|Seguro|全年齢|전체 이용가|全年龄
Suggestive|Sugerente|Suggestif|Sugestivo|やや性的|선정적|暗示性
Not Safe|No seguro|Déconseillé|Não seguro|閲覧注意|주의|不宜
Explicit|Explícito|Explicite|Explícito|過激|노골적|露骨
Manga|Manga|Manga|Mangá|マンガ|망가|日本漫画
Manhwa|Manhwa|Manhwa|Manhwa|マンファ|만화|韩国漫画
Manhua|Manhua|Manhua|Manhua|マンホア|중국 만화|中国漫画
Other|Otro|Autre|Outro|その他|기타|其他
Ongoing|En emisión|En cours|Em andamento|連載中|연재 중|连载中
Completed|Finalizado|Terminé|Concluído|完結|완결|已完结
Hiatus|En pausa|En pause|Em hiato|休載中|휴재|暂停连载
English|Inglés|Anglais|Inglês|英語|영어|英语
Spanish|Español|Espagnol|Espanhol|スペイン語|스페인어|西班牙语
French|Francés|Français|Francês|フランス語|프랑스어|法语
Portuguese|Portugués|Portugais|Português|ポルトガル語|포르투갈어|葡萄牙语
Japanese|Japonés|Japonais|Japonês|日本語|일본어|日语
Korean|Coreano|Coréen|Coreano|韓国語|한국어|韩语
Chinese|Chino|Chinois|Chinês|中国語|중국어|中文
Shounen|Shōnen|Shōnen|Shounen|少年|소년|少年
Seinen|Seinen|Seinen|Seinen|青年|청년|青年
Shoujo|Shōjo|Shōjo|Shoujo|少女|소녀|少女
Josei|Josei|Josei|Josei|女性|여성|女性
Kodomo|Kodomo|Kodomo|Kodomo|子供向け|어린이|儿童
Action|Acción|Action|Ação|アクション|액션|动作
Adult|Adulto|Adulte|Adulto|アダルト|성인|成人
Adventure|Aventura|Aventure|Aventura|冒険|모험|冒险
Boys Love|Boys Love|Boys Love|Boys Love|ボーイズラブ|BL|耽美
Comedy|Comedia|Comédie|Comédia|コメディ|코미디|喜剧
Crime|Crimen|Crime|Crime|犯罪|범죄|犯罪
Drama|Drama|Drame|Drama|ドラマ|드라마|剧情
Ecchi|Ecchi|Ecchi|Ecchi|エッチ|에치|Ecchi
Fantasy|Fantasía|Fantastique|Fantasia|ファンタジー|판타지|奇幻
Girls Love|Girls Love|Girls Love|Girls Love|ガールズラブ|GL|百合
Hentai|Hentai|Hentai|Hentai|ヘンタイ|헨타이|Hentai
Historical|Histórico|Historique|Histórico|歴史|역사|历史
Horror|Terror|Horreur|Terror|ホラー|공포|恐怖
Isekai|Isekai|Isekai|Isekai|異世界|이세계|异世界
Magical Girls|Chicas mágicas|Filles magiques|Garotas mágicas|魔法少女|마법소녀|魔法少女
Mature|Maduro|Mature|Maduro|成熟|성숙|成熟
Mecha|Mecha|Mecha|Mecha|メカ|메카|机甲
Medical|Médico|Médical|Médico|医療|의학|医疗
Mystery|Misterio|Mystère|Mistério|ミステリー|미스터리|悬疑
Philosophical|Filosófico|Philosophique|Filosófico|哲学的|철학|哲学
Psychological|Psicológico|Psychologique|Psicológico|心理|심리|心理
Romance|Romance|Romance|Romance|ロマンス|로맨스|爱情
Sci-Fi|Ciencia ficción|Science-fiction|Ficção científica|SF|SF|科幻
Slice of Life|Recuentos de la vida|Tranche de vie|Slice of Life|日常|일상|日常
Smut|Smut|Smut|Smut|スマット|스뮤트|Smut
Sports|Deportes|Sport|Esportes|スポーツ|스포츠|运动
Superhero|Superhéroes|Super-héros|Super-herói|スーパーヒーロー|슈퍼히어로|超级英雄
Thriller|Suspense|Thriller|Suspense|スリラー|스릴러|惊悚
Tragedy|Tragedia|Tragédie|Tragédia|悲劇|비극|悲剧
Wuxia|Wuxia|Wuxia|Wuxia|武侠|무협|武侠
Aliens|Alienígenas|Extraterrestres|Alienígenas|宇宙人|외계인|外星人
Animals|Animales|Animaux|Animais|動物|동물|动物
Cooking|Cocina|Cuisine|Culinária|料理|요리|美食
Crossdressing|Travestismo|Travestissement|Crossdressing|異性装|여장·남장|变装
Delinquents|Delincuentes|Délinquants|Delinquentes|不良|불량배|不良少年
Demons|Demonios|Démons|Demônios|悪魔|악마|恶魔
Genderswap|Cambio de género|Changement de sexe|Troca de gênero|性転換|성전환|性转
Ghosts|Fantasmas|Fantômes|Fantasmas|幽霊|유령|鬼魂
Gore|Gore|Gore|Gore|グロ|고어|血腥
Gyaru|Gyaru|Gyaru|Gyaru|ギャル|갸루|辣妹
Harem|Harén|Harem|Harém|ハーレム|하렘|后宫
Incest|Incesto|Inceste|Incesto|近親相姦|근친상간|乱伦
Loli|Loli|Loli|Loli|ロリ|로리|萝莉
Mafia|Mafia|Mafia|Máfia|マフィア|마피아|黑手党
Magic|Magia|Magie|Magia|魔法|마법|魔法
Martial Arts|Artes marciales|Arts martiaux|Artes marciais|武術|무술|武术
Military|Militar|Militaire|Militar|軍事|군사|军事
Monster Girls|Chicas monstruo|Filles monstres|Garotas monstro|モンスター娘|몬스터걸|魔物娘
Monsters|Monstruos|Monstres|Monstros|モンスター|몬스터|怪物
Music|Música|Musique|Música|音楽|음악|音乐
Ninja|Ninjas|Ninjas|Ninjas|忍者|닌자|忍者
Office Workers|Oficinistas|Employés de bureau|Funcionários de escritório|会社員|직장인|上班族
Police|Policía|Police|Polícia|警察|경찰|警察
Post-Apocalyptic|Posapocalíptico|Post-apocalyptique|Pós-apocalíptico|終末世界|포스트 아포칼립스|末世
Reincarnation|Reencarnación|Réincarnation|Reencarnação|転生|환생|转生
Revenge|Venganza|Vengeance|Vingança|復讐|복수|复仇
Reverse Harem|Harén inverso|Harem inversé|Harém reverso|逆ハーレム|역하렘|逆后宫
Samurai|Samuráis|Samouraïs|Samurais|侍|사무라이|武士
School Life|Vida escolar|Vie scolaire|Vida escolar|学園|학원|校园
Shota|Shota|Shota|Shota|ショタ|쇼타|正太
Supernatural|Sobrenatural|Surnaturel|Sobrenatural|超常現象|초자연|超自然
Survival|Supervivencia|Survie|Sobrevivência|サバイバル|서바이벌|生存
Time Travel|Viajes en el tiempo|Voyage dans le temps|Viagem no tempo|タイムトラベル|시간 여행|时空穿越
Traditional Games|Juegos tradicionales|Jeux traditionnels|Jogos tradicionais|伝統的ゲーム|전통 게임|传统游戏
Vampires|Vampiros|Vampires|Vampiros|吸血鬼|뱀파이어|吸血鬼
Video Games|Videojuegos|Jeux vidéo|Videogames|ゲーム|비디오 게임|电子游戏
Villainess|Villana|Méchante|Vilã|悪役令嬢|악녀|恶役千金
Virtual Reality|Realidad virtual|Réalité virtuelle|Realidade virtual|バーチャルリアリティ|가상현실|虚拟现实
Zombies|Zombis|Zombies|Zumbis|ゾンビ|좀비|丧尸
4-Koma|4-Koma|4-Koma|4-Koma|4コマ|4컷만화|四格漫画
Adaptation|Adaptación|Adaptation|Adaptação|アダプテーション|각색|改编
Anthology|Antología|Anthologie|Antologia|アンソロジー|앤솔로지|选集
Award Winning|Premiado|Primé|Premiado|受賞作|수상작|获奖作品
Doujinshi|Dōjinshi|Doujinshi|Doujinshi|同人誌|동인지|同人志
Full Color|A todo color|Pleine couleur|Colorido|フルカラー|풀컬러|全彩
Long Strip|Tira larga|Long strip|Tira longa|縦読み|롱스트립|长条漫画
Oneshot|Oneshot|One-shot|Oneshot|読切|단편|短篇
Web Comic|Webcómic|Webcomic|Webcomic|ウェブコミック|웹코믹|网络漫画
`;
const CODES = {Spanish:'es', French:'fr', Portuguese:'pt', Japanese:'ja', Korean:'ko', Chinese:'zh'};
const SLOT = {es:0, fr:1, pt:2, ja:3, ko:4, zh:5};
const LOCALE = {es:'es', fr:'fr', pt:'pt-BR', ja:'ja', ko:'ko', zh:'zh-CN'};
const exact = new Map(), pats = [];
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
RAW.trim().split('\n').forEach(line => {
  const c = line.split('|'); if (c.length !== 7) { console.warn('i18n row skipped', line.slice(0, 60)); return; }
  const key = c[0], out = c.slice(1);
  if (!/\{#?\d\}/.test(key)) { exact.set(key, out); return; }
  let re = '', last = 0; const kinds = [];
  key.replace(/\{(#?)(\d)\}/g, (m, hash, n, at) => { re += esc(key.slice(last, at)) + (hash ? '(\\d[\\d,]*)' : '([\\s\\S]+?)'); kinds.push(+n); last = at + m.length; return m; });
  re += esc(key.slice(last));
  pats.push({re:new RegExp('^' + re + '$'), kinds, out, len:key.length, hash:/\{#/.test(key)});
});
/* numbers first, then longer patterns, so the most specific row wins */
pats.sort((a,b) => (b.hash - a.hash) || (b.len - a.len));
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
let code = null;
function date(s){
  let m = s.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4})$/);
  if (m) return new Date(+m[3], MONTHS.indexOf(m[1]), +m[2]).toLocaleDateString(LOCALE[code], {year:'numeric', month:'long', day:'numeric'});
  m = s.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})$/);
  if (m) return new Date(+m[2], MONTHS.indexOf(m[1]), 1).toLocaleDateString(LOCALE[code], {year:'numeric', month:'long'});
  return null;
}
function core(s, depth){
  if (depth > 5) return null;
  const e = exact.get(s); if (e) return e[SLOT[code]];
  const d = date(s); if (d) return d;
  for (const p of pats){
    const m = s.match(p.re); if (!m) continue;
    const caps = {}; p.kinds.forEach((n, i) => { caps[n] = tr(m[i+1], depth + 1); });
    return p.out[SLOT[code]].replace(/\{(\d)\}/g, (x, n) => caps[n] ?? x);
  }
  let m = s.match(/^([\s\S]+?)( ▾)$/); if (m){ const t = core(m[1], depth + 1); if (t !== null) return t + m[2]; }
  m = s.match(/^([\s\S]+?):$/); if (m){ const t = core(m[1], depth + 1); if (t !== null) return t + ':'; }
  if (/ [-·] /.test(s)){
    let hit = false;
    const out = s.split(/( [-·] )/).map((part, i) => { if (i % 2) return part; const t = core(part.trim(), depth + 1); if (t === null) return part; hit = true; return t; }).join('');
    return hit ? out : null;
  }
  m = s.match(/^([·←→] ?)([\s\S]+)$/); if (m){ const t = core(m[2], depth + 1); if (t !== null) return m[1] + t; }
  return null;
}
function tr(text, depth = 0){
  const m = text.match(/^(\s*)([\s\S]*?)(\s*)$/); if (!m[2]) return text;
  const out = core(m[2], depth);
  return out === null || out === undefined ? text : m[1] + out + m[3];
}
/* ---------- applying it to the page ---------- */
const textState = new WeakMap(), attrState = new WeakMap();
const ATTRS = ['placeholder', 'aria-label', 'title'];
const out = src => code ? tr(src) : src;
function visit(el){
  if (el.nodeType === 3){ text(el); return; }
  if (el.nodeType !== 1 || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
  attrs(el);
  if (el.tagName === 'TEXTAREA' || el.tagName === 'NOSCRIPT') return;
  for (let n = el.firstChild; n; n = n.nextSibling) visit(n);
}
function text(n){
  const st = textState.get(n), src = st && n.nodeValue === st.out ? st.src : n.nodeValue, o = out(src);
  textState.set(n, {src, out:o}); if (o !== n.nodeValue) n.nodeValue = o;
}
function attrs(el){
  for (const a of ATTRS){
    if (!el.hasAttribute(a)) continue;
    const m = attrState.get(el) || {}, st = m[a], v = el.getAttribute(a), src = st && v === st.out ? st.src : v, o = out(src);
    m[a] = {src, out:o}; attrState.set(el, m); if (o !== v) el.setAttribute(a, o);
  }
}
let obs = null, busy = false;
function start(){
  if (obs || !document.body) return;
  obs = new MutationObserver(recs => {
    if (busy) return; busy = true;
    try { for (const r of recs){
      if (r.type === 'characterData') text(r.target);
      else if (r.type === 'attributes') attrs(r.target);
      else r.addedNodes.forEach(visit);
    } } finally { obs.takeRecords(); busy = false; }
  });
  obs.observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:ATTRS});
}
function setLang(name){
  const next = CODES[name] || null;
  start();
  if (next === code && document.documentElement.lang) return;
  code = next; document.documentElement.lang = next || 'en';
  busy = true; try { visit(document.body); } finally { obs?.takeRecords(); busy = false; }
}
return {setLang, t: s => out(String(s)), code: () => code, CODES, size: () => exact.size + pats.length};
})();
