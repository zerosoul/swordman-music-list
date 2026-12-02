/* eslint-disable react/jsx-no-target-blank */
import styled from 'styled-components';
import DongDongPark from './DongDongPark';

const StyledFooter = styled.footer`
  margin-top: 1rem;
  padding: 1.5rem 0 0.5rem 0;
  color: #ccc;
  text-align: center;
  font-size: 0.8rem;
  .link {
    padding: 0 0.4rem;
  }
  .ddp {
    display: flex;
    margin-bottom: 0.5rem;
  }
`;

export default function Footer() {
  return (
    <StyledFooter>
      <DongDongPark lang="zh" className="ddp" />
      <a className="link" target="_blank" href="https://github.com/zerosoul/swordman-music-list">
        Github
      </a>
      & Created By
      <a className="link" target="_blank" href="//yangerxiao.com">
        Tristan
      </a>
      with ❤️
    </StyledFooter>
  );
}
