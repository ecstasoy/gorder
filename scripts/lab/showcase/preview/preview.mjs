import { mount } from '../mount.mjs';

const links = {};
const params = new URL(location.href).searchParams;
const zh = params.get('lang') === 'zh';
const locale = zh ? 'zh' : 'en';
const page = params.get('page') ?? 'overview';
for (const link of document.querySelectorAll('nav a')) {
  const key = new URL(link.href).searchParams.get('page');
  if (zh) {
    link.textContent = { overview: '系统概览', playground: '普通下单', 'flash-sale': '限量抢购' }[key];
    link.href += '&lang=zh';
  }
  links[key] = link.href;
  if (key === page) link.setAttribute('aria-current', 'page');
}
document.querySelector('button').onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
};
const status = document.querySelector('[role=status]');
const toggle = document.createElement('a');
toggle.href = '?' + new URLSearchParams({ page, lang: zh ? 'en' : 'zh' });
toggle.textContent = zh ? 'EN' : '中文';
document.querySelector('nav').append(toggle);
if (zh) {
  document.documentElement.lang = 'zh-CN';
  document.title = 'Gorder · 嵌入预览';
  document.querySelector('nav').ariaLabel = '预览页面';
  document.querySelector('button').textContent = '切换主题';
  status.textContent = '正在加载回放…';
}
function onNavigate(params) {
  const route = new URLSearchParams({ page, lang: locale });
  for (const [name, value] of params) route.set(name, value);
  history.replaceState(history.state, '', '?' + route);
  route.set('lang', zh ? 'en' : 'zh');
  toggle.href = '?' + route;
}
const demo = mount(document.querySelector('main'), { page, links, locale, onNavigate });
try {
  await demo.ready;
  status.remove();
} catch (error) {
  status.textContent = zh ? '回放加载失败，请刷新重试。' : 'Recording unavailable. Refresh to try again.';
  console.error(error);
}
